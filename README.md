# TokView

TokView can run entirely on your Windows PC and be used by devices connected to the same home Wi-Fi.

## Start the local site

1. Install Node.js 18 or newer from https://nodejs.org/.
2. Download this repository to your PC and extract it.
3. Open PowerShell in the extracted `TikTokProfileViewer` folder.
4. Run:

```powershell
npm start
```

5. On the PC, open http://localhost:3000.

Keep the PowerShell window open while using the site.

## Open it on another device on your home Wi-Fi

1. On the PC, open PowerShell and run `ipconfig`.
2. Find the active Wi-Fi adapter's `IPv4 Address` (usually something like `192.168.0.25`).
3. On your phone or other device connected to the same Wi-Fi, open `http://YOUR-PC-IP:3000`, replacing the example with that IPv4 address.

If Windows Firewall asks, allow Node.js on **Private networks only**. Do not enable public-network access, configure router port forwarding, or share this address outside your home network. You can reserve the PC's local IP in your router if you want the address to stay consistent.

## API routes

- `GET /api/health`
- `GET /api/capabilities`

The frontend and API share the same local origin, avoiding the GitHub Pages HTTPS-to-local-HTTP browser restriction.

## TikTok data limitations

The current profile lookup uses TikTok's official Creator Profile Embed. TikTok controls whether it renders and what details it shows. The official Display API requires account-owner authorization; it does not provide arbitrary username lookup. Reposts, Stories, and follower/following lists are not available through the official embed.

This project does not scrape TikTok, use session cookies, bypass access controls, or fabricate profile data.
