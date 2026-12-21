import { WebSocketServer } from "ws";
import { createServer } from "node:http";
import { randomBytes } from "node:crypto";
const server=createServer((_,res)=>{res.writeHead(200,{"content-type":"text/plain"});res.end("SuperShare signaling server is running.");});
const wss=new WebSocketServer({server});
const rooms=new Map();
const code=()=>randomBytes(3).toString("hex").toUpperCase();
function send(ws,data){if(ws?.readyState===1)ws.send(JSON.stringify(data));}
wss.on("connection",ws=>{
 let room=null,role=null;
 ws.on("message",raw=>{
  let m;try{m=JSON.parse(raw.toString())}catch{return}
  if(m.type==="create"){
   room=code();role="sender";rooms.set(room,{sender:ws,receiver:null});
   send(ws,{type:"created",room});
  }else if(m.type==="join"){
   const wanted=String(m.room||"").toUpperCase();const r=rooms.get(wanted);
   if(!r||r.receiver){send(ws,{type:"error",message:"Room not found or already full."});return}
   room=wanted;role="receiver";r.receiver=ws;send(ws,{type:"joined",room});send(r.sender,{type:"peer-joined"});
  }else if(room){
   const r=rooms.get(room);const target=role==="sender"?r?.receiver:r?.sender;
   if(m.type==="leave"){send(target,{type:"peer-left"});rooms.delete(room);room=null;return}
   if(["offer","answer","ice"].includes(m.type))send(target,m);
  }
 });
 ws.on("close",()=>{if(room){const r=rooms.get(room);const target=role==="sender"?r?.receiver:r?.sender;send(target,{type:"peer-left"});if(role==="sender"||!r?.sender)rooms.delete(room);else if(r)r.receiver=null;}});
});
const port=Number(process.env.PORT||3001);server.listen(port,()=>console.log("SuperShare signaling on",port));