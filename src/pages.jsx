import React, { useState } from "react";
import { ArrowRight, Check, Copy, FileText, LockKeyhole, Radio, Smartphone, Zap } from "lucide-react";

const faqs = [
  ["Do I need to create an account?", "No. SuperShare does not have sign-up or user accounts. Create a room and share its six-character code with the other device."],
  ["Is there a file size limit?", "There is no cloud-upload quota because files are not uploaded to cloud storage. Practical limits depend on browser memory, available device storage, device performance and the network. Transfer chunks can be configured to 32, 64 or 128 KiB in Settings. The receiver must approve each incoming file before its data is sent."],
  ["Can the SuperShare server see my files?", "The signaling server relays room and WebRTC setup messages, not the file bytes. The receiving device must approve each file request before the sender transmits its contents. Once connected, file data travels over the browser's WebRTC data channel. The service does not provide a cloud file store."],
  ["Why did my transfer stop when I locked my phone?", "Some mobile browsers suspend background tabs or network activity when the screen locks. The receiver is asked to approve each file before transfer begins. Keep SuperShare open and, where possible, keep the device awake until the transfer finishes."],
  ["Can I send to more than one device?", "Not in the current version. A room supports one sender and one receiver at a time."],
  ["Who builds and maintains SuperShare?", "SuperShare is an independent project built and maintained by developer Mohit Raj."]
];

function FaqList() {
  return <div className="editorial-faq">{faqs.map(([q, a]) => <details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div>;
}

function Feature({ icon: Icon, title, children }) {
  return <article className="editorial-feature"><span className="feature-icon"><Icon size={19}/></span><h3>{title}</h3><p>{children}</p></article>;
}

function Steps({ items }) {
  return <div className="editorial-steps">{items.map(([title, body], i) => <article className="editorial-step" key={title}><span className="step-number">{String(i + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{body}</p></div></article>)}</div>;
}

function AboutPage() {
  return <main className="editorial-page">
    <div className="eyebrow">ABOUT</div>
    <h1>A quieter way to move files between your own devices.</h1>
    <p className="page-lede">SuperShare brings two browsers together so you can move files and short pieces of text directly between devices. No account to create, no cloud upload to wait for, and no extra app to install.</p>
    <section className="editorial-section"><div className="eyebrow">WHY IT EXISTS</div><h2>Sharing should feel simple.</h2><p>Email attachments are shaped by attachment limits and inboxes. Chat apps can recompress photos or make you hunt through old conversations. Cloud drives add an upload, a wait, and another copy to manage.</p><p>SuperShare takes a more direct route. A small signaling service introduces the two browsers and helps them exchange connection details. After a peer connection is established, file data moves through a WebRTC data channel between the devices rather than being uploaded to a SuperShare file-storage service.</p></section>
    <section className="editorial-section"><div className="eyebrow">HOW A TRANSFER WORKS</div><h2>From one screen to another.</h2><Steps items={[
      ["Pick files", "Choose one or more files on the sending device. The browser reads each file locally and sends it in small chunks after the connection is ready."],
      ["Create a room", "SuperShare asks the signaling service for a temporary six-character room code. Share that code or the generated QR image with the receiving device."],
      ["Pair the devices", "The receiving browser joins the room. The signaling service passes the WebRTC offer, answer and ICE connection messages between the two browsers."],
      ["Connect directly", "When the network allows it, the browsers establish a peer connection and open a WebRTC data channel. No file upload to the signaling server is part of this flow."],
      ["Transfer", "File chunks and SuperClipboard text travel over that data channel. Keep both devices online and the page open until the transfer completes."]
    ]}/></section>
    <section className="editorial-section"><div className="eyebrow">THE PRINCIPLES</div><h2>Useful by design.</h2><div className="feature-stack">
      <Feature icon={LockKeyhole} title="Private by design">Files are sent over a peer-to-peer WebRTC data channel after the browsers connect. The signaling service handles connection setup, not cloud file storage.</Feature>
      <Feature icon={Zap} title="Direct and quick">Your devices exchange file data directly when the network permits a peer connection. Actual speed depends on both devices and their network paths.</Feature>
      <Feature icon={Smartphone} title="Works in the browser">Use a modern browser with WebRTC data-channel support on a phone, tablet, laptop or desktop.</Feature>
      <Feature icon={Radio} title="SuperClipboard">Send a text snippet, link or code to the connected device. SuperShare only sends text you enter; it does not read your clipboard automatically.</Feature>
    </div></section>
    <section className="editorial-section"><div className="eyebrow">WHAT TO EXPECT</div><h2>A few practical details.</h2><ul className="editorial-list"><li>Both devices need to stay online with SuperShare open. Locking a phone may pause browser activity and interrupt a transfer.</li><li>Large files depend on browser memory, device performance and free storage on the receiving device.</li><li>Strict office, school or mobile networks can block direct connections. The current WebRTC configuration uses public STUN servers and does not configure a TURN relay.</li><li>Rooms are held in the signaling server's memory while participants are connected. Inactive rooms automatically expire after 15 minutes.</li><li>The current room flow supports one sender and one receiver. Password-protected rooms and recipient approval are not implemented. Each room accepts one receiver.</li></ul></section>
    <section className="editorial-section"><div className="eyebrow">RESPONSIBLE USE</div><h2>Share thoughtfully.</h2><p>Only share files you own or have permission to share. Do not use SuperShare to distribute malware or illegal content, and accept files only from people you trust. Always check a file before opening it.</p></section>
    <section className="editorial-section"><div className="eyebrow">FAQ</div><h2>Questions, answered.</h2><FaqList/></section>
    <section className="editorial-cta"><h2>Ready when you are.</h2><p>Bring your devices together and share directly.</p><a className="primary-link" href="/SuperShare/">Start sharing <ArrowRight size={16}/></a></section>
  </main>;
}

function PrivacyPage() {
  return <main className="editorial-page">
    <div className="eyebrow">PRIVACY POLICY</div>
    <h1>Your files are yours. Here is exactly what we do and don't handle.</h1>
    <p className="page-lede">This policy describes the current SuperShare web app and its signaling service. It is written to reflect the code that is deployed today, not features that may be added later.</p>
    <p className="policy-date">Last updated: December 22, 2026</p>
    <div className="privacy-summary"><strong>In short</strong><p>File bytes and SuperClipboard messages travel between connected browsers over a WebRTC data channel. The signaling service passes room and connection-setup messages and keeps active room state in server memory. Your theme and recent transfer list are stored in this browser's localStorage. SuperShare does not provide user accounts or cloud file storage.</p></div>
    <section className="policy-section"><h2>01. Who we are</h2><p>SuperShare is a free peer-to-peer file-sharing web app developed and maintained by independent developer Mohit Raj. Direct contact details are not available yet; see the <a href="/SuperShare/contact">Contact page</a> for the current status.</p></section>
    <section className="policy-section"><h2>02. What we do not collect</h2><p>The current app does not ask you to create an account or submit a name, phone number or email address. It does not upload file contents to a SuperShare cloud-storage service. It does not implement an analytics or advertising SDK, and it does not create a server-side user profile.</p><p>This does not mean that hosting, network or font providers receive no technical request data. See the sections below.</p></section>
    <section className="policy-section"><h2>03. Information that passes through our server</h2><p>The signaling service is a WebSocket server hosted as the SuperShare signaling service on Render. It handles the following information to introduce the two devices:</p><div className="table-scroll"><table><thead><tr><th>Information</th><th>Why</th></tr></thead><tbody><tr><td>Six-character room code</td><td>Identifies the in-memory room that a receiver is trying to join.</td></tr><tr><td>Room participant connection state</td><td>Lets the server know which sender and receiver sockets belong to a room.</td></tr><tr><td>WebRTC offer and answer</td><td>Passes session descriptions between the two browsers so they can negotiate a peer connection.</td></tr><tr><td>ICE candidates</td><td>Passes network connection candidates between the browsers.</td></tr><tr><td>WebSocket connection metadata</td><td>Required to establish and maintain a connection to the hosted signaling service; hosting infrastructure may process routine request and network metadata.</td></tr></tbody></table></div><p>The current server keeps room state in memory and removes it when the sender disconnects or the room is otherwise cleared by the connection flow. It does not implement a database, timed room expiry or inactivity cleanup. The server code does not relay file chunks or SuperClipboard message contents.</p></section>
    <section className="policy-section"><h2>04. Connection helpers</h2><p>The current WebRTC configuration uses Google's public STUN endpoints (stun.l.google.com and stun1.l.google.com) to help browsers discover a possible direct network path. STUN providers may receive standard connection information such as your public IP address. No TURN relay is configured in the current code. Some networks may therefore prevent a direct connection from being established.</p></section>
    <section className="policy-section"><h2>05. Information stored in your browser</h2><div className="table-scroll"><table><thead><tr><th>Item</th><th>Storage</th><th>Purpose</th></tr></thead><tbody><tr><td>Theme preference</td><td>localStorage key ss-theme</td><td>Remembers the light or dark theme.</td></tr><tr><td>Recent transfers</td><td>localStorage key ss-history</td><td>Keeps a short list of recent sent and received file names, direction and local date/time.</td></tr><tr><td>Room and connection state</td><td>In-memory page state</td><td>Tracks the active room and WebRTC connection while the page is open. The current app does not persist room state in sessionStorage.</td></tr></tbody></table></div><p>Clearing this site's browser data removes the localStorage items. Closing or refreshing the page clears the in-memory room and connection state.</p></section>
    <section className="policy-section"><h2>06. Camera access</h2><p>If you choose “Scan QR code” on the Receive panel, the app requests camera access to read a SuperShare room invitation. Camera video is processed in the browser for QR decoding and is not uploaded to the SuperShare signaling server. You can deny permission and enter the six-character room code manually.</p></section>
    <section className="policy-section"><h2>07. Third-party content</h2><p>The site loads the Newsreader and JetBrains Mono typefaces and Material Symbols from Google Fonts. When your browser requests these resources, Google may receive standard request metadata such as your IP address, browser details and the requested font URL. The website and signaling service are hosted on third-party infrastructure; those providers may process technical data needed to deliver and secure the service.</p></section>
    <section className="policy-section"><h2>08. Security</h2><p>The deployed website uses HTTPS and the signaling endpoint uses secure WebSockets (WSS). WebRTC data channels use browser-provided DTLS transport encryption. SuperShare does not add a separate application-level file-encryption layer. Room codes are short random identifiers, not passwords. The current app has no room-password feature. Only connect with people you trust and inspect received files before opening them.</p></section>
    <section className="policy-section"><h2>09. Children</h2><p>SuperShare is a general-purpose file-sharing tool and is not directed specifically at children under 13. It does not offer child accounts or age-based features.</p></section>
    <section className="policy-section"><h2>10. Your choices and rights</h2><p>There are no SuperShare server profiles to access or edit. You can clear the theme and recent-transfer data by clearing this site's browser storage. You can choose not to create or join a room. If you need to make a privacy inquiry, use the Contact page once direct contact channels are published.</p></section>
    <section className="policy-section"><h2>11. Changes to this policy</h2><p>If the app's data practices change — including the addition of contact channels, analytics or advertising — this policy will be updated and its “Last updated” date will change before or when those changes take effect.</p></section>
    <section className="policy-section"><h2>12. Contact</h2><p>For support, privacy questions or feedback, email <a href="mailto:mohitcoderxyz@gmail.com">mohitcoderxyz@gmail.com</a> or visit the <a href="/SuperShare/contact">SuperShare Contact page</a>.</p></section>
  </main>;
}

function ContactPage() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("Bug report");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  async function copyReport() {
    const report = ["SuperShare feedback", "Name: " + (name.trim() || "Not provided"), "Topic: " + topic, "", "Message:", message.trim() || "No details provided"].join("\n");
    try {
      await navigator.clipboard.writeText(report);
      setCopied(true);
      setTimeout(() => setCopied(false), 3500);
    } catch {
      setCopied(false);
      window.prompt("Copy your SuperShare report:", report);
    }
  }
  return <main className="editorial-page">
    <div className="eyebrow">CONTACT</div><h1>Say hello, report a bug or suggest an idea.</h1>
    <p className="page-lede">SuperShare is built and maintained by Mohit Raj. For support, bug reports or suggestions, send an email using the address below.</p>
    <div className="contact-cards"><article><div className="eyebrow">DIRECT CONTACT</div><h2>Email support</h2><p><a href="mailto:mohitcoderxyz@gmail.com">mohitcoderxyz@gmail.com</a></p><p>Use your email app to send support requests, bug reports or suggestions.</p>{/* Add the official support email and developer website here when available. */}</article><article><div className="eyebrow">RESPONSE TIME</div><h2>A few days</h2><p>Usually within a few days once direct contact opens. Bug reports with clear steps to reproduce get answered fastest.</p></article></div>
    <section className="editorial-section report-card"><div className="eyebrow">FEEDBACK</div><h2>Prepare a bug report</h2><p>Write your message here, then open an email draft or copy the formatted report to share it.</p>
      <label>Your name <span>(optional)</span><input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name"/></label>
      <label>Topic<select value={topic} onChange={e=>setTopic(e.target.value)}><option>Question</option><option>Bug report</option><option>Feature idea</option></select></label>
      <label>Message<textarea value={message} onChange={e=>setMessage(e.target.value)} rows={6} placeholder="What happened? What did you expect to happen?"/></label>
      <button className="primary-link report-copy" onClick={copyReport}>{copied ? <Check size={16}/> : <Copy size={16}/>} {copied ? "Report copied" : "Copy report details"}</button>
      <p className="copy-feedback" role="status">{copied ? "Your report details are copied to the clipboard." : "Nothing is sent to a server when you prepare or copy this report."}</p>
      <a className="secondary-action" style={{marginLeft:10}} href={"mailto:mohitcoderxyz@gmail.com?subject="+encodeURIComponent("SuperShare "+topic)+"&body="+encodeURIComponent("Name: "+(name.trim()||"Not provided")+"\n\n"+message.trim())}>Email this report</a>
    </section>
    <section className="editorial-section"><div className="eyebrow">HELPFUL DETAILS</div><h2>Make bug reports easier to investigate.</h2><ul className="editorial-list"><li>Your device model and browser name/version.</li><li>Whether both devices were on the same Wi-Fi network.</li><li>What you expected, what actually happened, and any error message shown.</li><li>Please do not send private files, passwords or active room codes.</li><li>Read the <a href="/SuperShare/privacy">Privacy Policy</a> before sharing diagnostic details.</li></ul></section>
  </main>;
}

export function InfoPage({ path }) {
  if (path === "/about") return <AboutPage/>;
  if (path === "/privacy") return <PrivacyPage/>;
  if (path === "/contact") return <ContactPage/>;
  return <main className="editorial-page"><div className="eyebrow">FAQ</div><h1>Questions, answered.</h1><p className="page-lede">Straight answers about how SuperShare works today.</p><FaqList/></main>;
}
