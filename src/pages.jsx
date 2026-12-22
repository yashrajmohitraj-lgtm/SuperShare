import React from "react";
import { ShieldCheck, Zap, Smartphone, ArrowLeft, Lock, CircleHelp, Radio, FileCheck2 } from "lucide-react";

const content = {
  "/about": {
    eyebrow: "ABOUT SUPERSHARE",
    title: "A simpler way to share.",
    intro: "SuperShare helps you move files and useful snippets between devices without accounts, complicated setup, or uploading files to a cloud drive.",
    blocks: [
      ["Why SuperShare exists", "Moving a photo from your phone to a laptop or sending a document to another device should be simple. SuperShare brings the devices together in a browser and lets them exchange data directly whenever the network allows."],
      ["How sharing works", "Choose files on the sending device and create a room. Share the room code or QR code with the receiving device. Once the devices connect, the receiver can receive the files through a peer-to-peer WebRTC data channel."],
      ["A connection, not a cloud drive", "The signaling service helps the browsers discover and connect to each other. It coordinates the session; it is not designed to store your files."],
      ["Made for everyday devices", "Use a modern browser on a phone, tablet, laptop, or desktop. No separate app installation or account is required."],
      ["A few things to know", "Keep both devices online and leave SuperShare open while a transfer is running. Mobile browsers may pause background activity, and very large transfers depend on browser and device limits."]
    ]
  },
  "/privacy": {
    eyebrow: "PRIVACY POLICY",
    title: "Your files are yours.",
    intro: "This page explains what SuperShare handles when you create a room and share data. SuperShare is designed for direct device-to-device transfers, not cloud file storage.",
    blocks: [
      ["1. What we do not ask for", "You do not need to create an account or provide your name, phone number, or email address to use the sharing features."],
      ["2. Files and shared text", "Files and text are sent through a peer-to-peer WebRTC data channel after the devices connect. The SuperShare signaling server is used to coordinate the connection and is not intended to receive or store the contents of your files."],
      ["3. Signaling information", "To connect devices, the signaling service handles a temporary room code and WebRTC signaling messages such as offers, answers, and ICE candidates. These messages can contain network information, including IP-address-related connection details. The current signaling service keeps active room state in server memory and removes room state when participants disconnect; it does not implement a database for this information."],
      ["4. Network services", "Your browser may contact public STUN services to discover a network path between devices. Those services can receive standard connection information, including your public IP address. Network conditions and browser behavior can affect how a connection is established."],
      ["5. Information stored on your device", "SuperShare stores your selected theme and recent transfer history in your browser's localStorage. This information stays in that browser unless you clear the site's data. The current app keeps a short recent-transfer list on the device."],
      ["6. Camera access", "If you choose to scan a room QR code, your browser may ask for camera permission. QR scanning is performed in the browser to read the room link. You can instead enter the room code manually."],
      ["7. Hosting and third parties", "The website is hosted using third-party infrastructure. Hosting providers may process routine technical request data to deliver and protect the service. The site also loads its web fonts from Google Fonts, which may receive standard browser request information."],
      ["8. Security and safe sharing", "WebRTC data channels use transport encryption provided by the browser. No online service can guarantee perfect security. Only connect with people you trust, check what you are receiving, and avoid sharing sensitive material on devices or networks you do not trust."],
      ["9. Children", "SuperShare is a general-purpose sharing tool and is not designed specifically for children."],
      ["10. Changes to this policy", "This policy may be updated when the service or its data practices change. The latest version will be published on this page."]
    ]
  },
  "/contact": {
    eyebrow: "CONTACT",
    title: "We’re listening.",
    intro: "This page is the place for SuperShare announcements about support and ways to get in touch. Contact information will be added here when it is ready.",
    blocks: [
      ["Questions and feedback", "Suggestions, questions, and reports about problems help improve SuperShare."],
      ["Support details", "Official contact information will be published on this page later."]
    ]
  },
  "/faq": {
    eyebrow: "FAQ",
    title: "Questions, answered.",
    intro: "Helpful details about rooms, transfers, privacy, and supported devices.",
    blocks: [
      ["Do I need to create an account?", "No. You can create a room and connect another device without signing up."],
      ["Is there a file size limit?", "SuperShare does not have a cloud upload quota because files are not uploaded to cloud storage. Practical limits depend on the browser, available device memory, storage, and network conditions."],
      ["Can the SuperShare server see my files?", "The signaling server coordinates the connection. File contents are sent through the peer-to-peer WebRTC data channel rather than uploaded to the signaling server."],
      ["Why did my transfer stop when I locked my phone?", "Some mobile browsers pause background tabs or suspend network activity when the screen is locked. Keep SuperShare open and the device awake during a transfer."],
      ["Can I send to more than one device?", "The current room flow is designed for one sender and one receiver at a time. Multi-device sending is not available in the current version."],
      ["Can I use a QR code?", "Yes. Create a room on the sending device and scan its QR code on the receiving device, or enter the room code manually."],
      ["Does SuperShare work offline?", "No. Both devices need an internet or local network connection so the browsers can establish a peer-to-peer connection."],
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
