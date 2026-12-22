# SuperShare

**Share Anything. Instantly. ⚡**

Share files and text directly between devices using WebRTC. The browser-to-browser data channel carries the actual transfer; the signaling service only helps devices establish the connection.

## Run locally

1. Install Node.js 20+.
2. Run `npm install`.
3. Start signaling: `npm run server` (port 3001).
4. In another terminal run `npm run dev`.
5. Open the Vite URL on two devices/tabs. Create a room on one and join with its code on the other.

## Deploy

### 1. Deploy the signaling service on Render

This repository includes a `render.yaml` Blueprint.

1. Sign in to Render and choose **New → Blueprint**.
2. Connect the `yashrajmohitraj-lgtm/SuperShare` GitHub repository.
3. Render reads `render.yaml` and creates the `supershare-signaling` Node web service.
4. After it is live, copy its public URL and change the scheme from `https://` to `wss://` (example: `wss://supershare-signaling.onrender.com`).

### 2. Connect GitHub Pages to the signaling service

1. Open the repository's **Settings → Secrets and variables → Actions → Variables**.
2. Create a repository variable named `VITE_SIGNAL_URL`.
3. Set its value to the Render WebSocket URL beginning with `wss://`.
4. Open **Actions → Deploy SuperShare to GitHub Pages** and run the workflow again, or push a new commit.

The workflow reads `VITE_SIGNAL_URL` at build time. Do not put the URL in a secret; it is a public endpoint, not a credential.

## Features

- QR room invite and six-character room code
- WebRTC peer-to-peer file transfer
- Drag/drop and multi-file selection
- Manual text/link sharing
- Transfer progress, speed and local history
- Responsive light/dark theme with saved preference

## Important notes

- The signaling service must be online for devices to create or join rooms.
- STUN is configured; some networks need a TURN relay for reliable connectivity.
- Keep both devices' pages open during transfer. Mobile browsers may suspend background tabs.
- Clipboard sharing is manual and permission-dependent.
- Pause/resume is not implemented yet.
