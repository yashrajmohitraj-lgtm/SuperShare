import React from "react";
import { ShieldCheck, Zap, Smartphone, ArrowLeft, Lock, CircleHelp } from "lucide-react";

const content = {
  "/about": {
    eyebrow: "ABOUT SUPERSHARE",
    title: "Sharing should feel simple.",
    intro: "SuperShare helps you move files and messages directly between your devices, without creating an account or uploading your files to cloud storage.",
    blocks: [
      ["Direct device-to-device sharing", "A room brings two browsers together so they can exchange files through a peer-to-peer connection."],
      ["Made for everyday devices", "Use a modern browser on a phone, tablet, laptop, or desktop. No separate app installation is required."],
      ["Your files stay yours", "The signaling service helps devices find each other. File transfer takes place over the peer connection."]
    ]
  },
  "/privacy": {
    eyebrow: "PRIVACY",
    title: "Your privacy matters.",
    intro: "SuperShare is designed for direct sharing. This page explains the intended data flow in clear language.",
    blocks: [
      ["Files", "Files are transferred directly between connected devices using WebRTC. SuperShare does not provide cloud file storage."],
      ["Room connection", "A signaling service exchanges the connection information needed to connect devices. Room codes and connection metadata are used to establish a session."],
      ["Local browser data", "Transfer history and theme preferences may be stored in your browser on this device. You can clear local browser data to remove them."],
      ["A note about network connections", "Depending on network conditions, WebRTC may use network infrastructure such as STUN or TURN services. Avoid sharing sensitive files on devices or networks you do not trust."]
    ]
  },
  "/contact": {
    eyebrow: "CONTACT",
    title: "Get in touch.",
    intro: "Questions, feedback, and suggestions about SuperShare are welcome. Contact details will be published here soon.",
    blocks: [
      ["Feedback", "You can share suggestions and report issues so SuperShare can keep getting better."],
      ["Support information", "Official support contact information will be added here."]
    ]
  },
  "/faq": {
    eyebrow: "FAQ",
    title: "Questions, answered.",
    intro: "A few helpful answers before you share.",
    blocks: [
      ["Do I need to create an account?", "No. You can create a room and connect another device without signing up."],
      ["Is there a file size limit?", "There is no fixed SuperShare upload quota because files are not uploaded to cloud storage. Practical limits depend on the browser, available device memory, storage, and network conditions."],
      ["Can the SuperShare server see my files?", "The signaling server coordinates the connection; file contents are sent over the peer-to-peer WebRTC data channel, not uploaded to the signaling server."],
      ["Why did my transfer stop when I locked my phone?", "Some mobile browsers pause background tabs or suspend network activity when the screen is locked. Keep SuperShare open and the device awake during a transfer."],
      ["Can I send to more than one device?", "The current room flow is designed around connecting a sender and a receiver. Multi-device sending is not available yet."],
      ["Which devices are supported?", "SuperShare works in modern browsers that support WebRTC data channels. Keep your browser up to date for the best experience."]
    ]
  }
};

export function InfoPage({ path, onHome }) {
  const page = content[path] || content["/about"];
  return <main className="info-main">
    <a className="back-home" href="/SuperShare/" onClick={onHome}><ArrowLeft size={16}/> Back to SuperShare</a>
    <section className="info-hero">
      <div className="eyebrow">{page.eyebrow}</div>
      <h1>{page.title}</h1>
      <p>{page.intro}</p>
    </section>
    <section className={path === "/faq" ? "info-list faq-list" : "info-list"}>
      {page.blocks.map(([heading, body]) => <details className="info-item" key={heading}>
        <summary>{heading}<span>+</span></summary>
        <p>{body}</p>
      </details>)}
    </section>
    <div className="info-note"><ShieldCheck size={18}/> SuperShare · Fast · Secure · Instant</div>
  </main>;
}
