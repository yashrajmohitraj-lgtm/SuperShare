# SuperShare

**Your files. Your devices. Directly.**

Share files and text directly between devices using WebRTC. The browser-to-browser data channel carries the actual transfer; the signaling service only helps devices establish the connection.

## Run locally

1. Install Node.js 20+.
2. Run `npm install`.
3. Start signaling: `npm run server` (port 3001).
4. In another terminal run `npm run dev`.
5. Open the Vite URL on two devices/tabs. Create a room on one and join with its code on the other.

## Deploy

The repository includes a Render Blueprint (`render.yaml`) and a GitHub Actions workflow for GitHub Pages.

1. Deploy the signaling service on Render using the Blueprint.
2. Add the public WebSocket URL (for example `wss://supershare-signaling.onrender.com`) as the repository Actions variable `VITE_SIGNAL_URL`.
3. Push to `main` or manually run **Deploy SuperShare to GitHub Pages**.

## Features

- QR room invitation, six-character room code and camera QR scanning
- WebRTC peer-to-peer file transfer with progress and speed
- Drag/drop, multi-file selection and folder selection
- Manual text, link and code sharing
- Up to 50 recent transfers with search and sent/received counts
- Adjustable 32 / 64 / 128 KB transfer chunks
- Saved light/dark appearance and mobile-first layout
- Signaling health endpoint and automatic expiry of inactive rooms after 15 minutes

## Important limitations

- A room supports one sender and one receiver.
- Password-protected rooms and incoming-file approval are not implemented yet.
- Pause/resume and automatic recovery after a dropped connection are not implemented.
- STUN is configured; some networks need a TURN relay for reliable connectivity.
- Keep both devices' pages open and foregrounded during transfer; mobile browsers may suspend background tabs.
- Clipboard sharing is manual and permission-dependent.
- File data is sent peer-to-peer. Signaling messages and temporary room membership are handled by the Render service.
