import { WebSocketServer } from "ws";
import { createServer } from "node:http";
import { randomBytes } from "node:crypto";

const ROOM_TTL = 15 * 60 * 1000;
const rooms = new Map();
const server = createServer((req, res) => {
  if (req.url === "/" || req.url === "/health") {
    res.writeHead(200, { "content-type": "application/json", "cache-control": "no-store" });
    res.end(JSON.stringify({ status: "ok", service: "SuperShare signaling", activeRooms: rooms.size }));
    return;
  }
  res.writeHead(404, { "content-type": "application/json" });
  res.end(JSON.stringify({ error: "Not found" }));
});
const wss = new WebSocketServer({ server, maxPayload: 64 * 1024 });
const code = () => randomBytes(3).toString("hex").toUpperCase();
function send(ws, data) { if (ws?.readyState === 1) ws.send(JSON.stringify(data)); }
function removeRoom(room, notify = true) {
  const entry = rooms.get(room);
  if (!entry) return;
  if (notify) { send(entry.sender, { type: "peer-left" }); send(entry.receiver, { type: "peer-left" }); }
  rooms.delete(room);
}
wss.on("connection", ws => {
  let room = null, role = null;
  ws.on("message", raw => {
    let m; try { m = JSON.parse(raw.toString()); } catch { return; }
    if (!m || typeof m.type !== "string") return;
    if (m.type === "create") {
      if (room) removeRoom(room, false);
      room = code(); role = "sender";
      rooms.set(room, { sender: ws, receiver: null, lastActivity: Date.now() });
      send(ws, { type: "created", room }); return;
    }
    if (m.type === "join") {
      const wanted = String(m.room || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
      const entry = rooms.get(wanted);
      if (!/^[A-F0-9]{6}$/.test(wanted) || !entry || entry.receiver || Date.now() - entry.lastActivity > ROOM_TTL) {
        send(ws, { type: "error", message: "Room not found, expired, or already full." });
        if (entry && Date.now() - entry.lastActivity > ROOM_TTL) removeRoom(wanted);
        return;
      }
      room = wanted; role = "receiver"; entry.receiver = ws; entry.lastActivity = Date.now();
      send(ws, { type: "joined", room }); send(entry.sender, { type: "peer-joined" }); return;
    }
    if (!room) return;
    const entry = rooms.get(room); if (!entry) return;
    entry.lastActivity = Date.now();
    const target = role === "sender" ? entry.receiver : entry.sender;
    if (m.type === "leave") {
      send(target, { type: "peer-left" });
      if (role === "sender") removeRoom(room, false); else entry.receiver = null;
      room = null; role = null; return;
    }
    if (["offer", "answer", "ice"].includes(m.type)) send(target, m);
  });
  ws.on("close", () => {
    if (!room) return;
    const entry = rooms.get(room); if (!entry) return;
    send(role === "sender" ? entry.receiver : entry.sender, { type: "peer-left" });
    if (role === "sender") rooms.delete(room);
    else { entry.receiver = null; entry.lastActivity = Date.now(); }
    room = null;
  });
  ws.on("error", error => console.error("SuperShare socket error:", error.message));
});
const expiryTimer = setInterval(() => {
  const now = Date.now();
  for (const [room, entry] of rooms) if (now - entry.lastActivity > ROOM_TTL) removeRoom(room);
}, 60_000);
expiryTimer.unref?.();
const port = Number(process.env.PORT || 3001);
server.listen(port, () => console.log("SuperShare signaling on", port));
