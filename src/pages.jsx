import React from "react";
import { ShieldCheck, ArrowLeft, Zap, Smartphone, Lock, CircleHelp, Send, Globe2 } from "lucide-react";

const content = {
  "/about": {
    eyebrow: "ABOUT SUPERSHARE",
    title: "A simpler way to share between your devices.",
    intro: "SuperShare helps you move files, text, links and code directly between devices. No account to create and no cloud drive to wait for.",
    blocks: [
      ["Why SuperShare exists", "Moving something from your phone to your laptop should be simple. SuperShare brings two browsers together so you can share without sending files through a cloud-storage account."],
      ["How sharing works", "Choose files on the sending device and create a room. Open SuperShare on the receiving device, enter the room code or scan its QR code, then connect and transfer."],
      ["Direct by design", "After the devices connect, file data travels through a WebRTC peer connection. The signaling service helps the browsers find each other; it is not a cloud file locker."],
      ["Made for everyday devices", "Use a modern browser on a phone, tablet, laptop or desktop. Keep both devices online and leave the page open until the transfer finishes."]
    ]
  },
  "/privacy": {
    eyebrow: "PRIVACY POLICY",
    title: "Your files are yours.",
    intro: "This page explains what SuperShare is designed to handle when you connect devices and share content.",
    blocks: [
      ["Files and shared text", "SuperShare is designed to send file data and shared text directly between connected devices over a WebRTC data channel. The signaling service is used to coordinate the connection, not as cloud file storage."],
      ["Connection information", "To connect two browsers, the signaling service processes room and WebRTC connection messages. These messages may include network details such as IP addresses or connection candidates. They are used to establish the session."],
      ["Browser storage", "Your theme preference and recent transfer list may be saved locally in your browser so they remain available on this device. They are not a user account. Clear this site's browser data to remove locally stored information."],
      ["Network services", "Your browser may contact STUN services to discover a route between devices. Depending on network conditions and server configuration, connection traffic may use network relay infrastructure. Network providers can process technical connection data."],
      ["Camera access", "If you choose to scan a room QR code, your browser may ask for camera permission. QR scanning is used to read the room link so you can join."],
      ["Security and safe use", "WebRTC data channels provide transport encryption, but no online service or device is risk-free. Only share room details with the intended recipient and accept files only from people you trust."],
      ["Policy updates", "If SuperShare's data handling changes, this page will be updated to describe those changes."]
    ]
  },
  "/contact": {
    eyebrow: "CONTACT",
    title: "We’re listening.",
    intro: "Have a question, found a problem, or have an idea to improve SuperShare? This page is the place for support and feedback information.",
    blocks: [
      ["Questions and feedback", "We welcome thoughtful suggestions about the sharing experience, usability and accessibility."],
      ["Bug reports", "When reporting a problem, include what you were trying to do, which type of device and browser you used, and what happened. Please do not include private files or sensitive information."],
      ["Contact details", "Official contact information will be added here."]
    ]
  },
  "/faq": {
    eyebrow: "FAQ",
    title: "Questions, answered.",
    intro: "A few helpful answers before you share.",
    blocks: [
      ["Do I need to create an account?", "No. You can create a room and connect another device without signing up."],
      ["Is there a file size limit?", "SuperShare does not use a cloud upload quota. Practical limits depend on the browser, available device memory and storage, and network conditions. Very large transfers may be limited by the device or browser."],
      ["Can the SuperShare server see my files?", "The signaling service coordinates the connection. File data is sent over the peer-to-peer WebRTC data channel rather than uploaded to SuperShare cloud storage."],
      ["Why did my transfer stop when I locked my phone?", "Some mobile browsers pause background tabs or suspend network activity when the screen is locked. Keep SuperShare open and the device awake until the transfer finishes."],
      ["Can I send to more than one device?", "The current room flow is designed for a sender and a receiver. Sending to multiple receiving devices is not currently supported."],
      ["Can I share text and links too?", "Yes. Use SuperClipboard after the devices are connected to send text, links or code snippets between them."],
      ["Which devices are supported?", "SuperShare works in modern browsers that support WebRTC data channels. Keep your browser up to date for the best experience."]
    ]
  }
};

export function InfoPage({ path }) {
  const page = content[path] || content["/about"];
  return <main className="info-main">
    <a className="back-home" href="/SuperShare/"><ArrowLeft size={16}/> Back to SuperShare</a>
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
    {path === "/about" && <section className="about-principles">
      <div><Lock/><b>Private by design</b><p>Direct sharing without a cloud file locker.</p></div>
      <div><Zap/><b>Quick to start</b><p>Pair devices with a short room code or QR.</p></div>
      <div><Smartphone/><b>Works in a browser</b><p>Use the devices you already have.</p></div>
    </section>}
    <div className="info-note"><ShieldCheck size={18}/> SuperShare · Fast · Secure · Instant</div>
  </main>;
}
