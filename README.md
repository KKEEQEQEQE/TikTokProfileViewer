# TokView

A lightweight public TikTok viewer hosted on GitHub Pages, with a separate Cloudflare Worker API.

## Website

GitHub Pages: https://kkeeqeqeqe.github.io/TikTokProfileViewer/

## API

The API source is in `api/` and is designed for Cloudflare Workers.

### Routes

- `GET /health` — service health and version.
- `GET /v1/oembed?url=https%3A%2F%2Fwww.tiktok.com%2F%40creator%2Fvideo%2F...` — requests TikTok's official video oEmbed response and returns a normalized subset.
- `GET /v1/profile?username=creator` — currently returns `501 authorization_required`. TikTok's official Display API requires the account owner to authorize the app; it is not an arbitrary public-username lookup API.

### Deploy the API

1. Create a Cloudflare account and a Worker named `tokview-api` (or let Wrangler create it).
2. In Cloudflare, create an API token with permission to edit Workers.
3. In this GitHub repository, open **Settings → Secrets and variables → Actions** and add:
   - `CLOUDFLARE_API_TOKEN`
   - `CLOUDFLARE_ACCOUNT_ID`
4. Push a change under `api/` or manually run **Actions → Deploy TokView API**.
5. Your API base URL will be `https://tokview-api.<your-workers-subdomain>.workers.dev`.

For local development, install Wrangler and run `npx wrangler dev` from the `api` directory.

## Data access and limitations

- The Worker does not scrape TikTok pages, use session cookies, or bypass access controls.
- TikTok's official Display API can provide data for an account owner who authorizes the app and grants the required scopes. TikTok developer app setup and approval are required before adding that OAuth flow.
- Public profile embeds and video oEmbed are separate from account-owner API authorization.
- Reposts, Stories, and follower/following lists are not exposed by the official Display API in the same way as profile/video data.

## Current website functionality

The GitHub Pages frontend accepts a username and attempts TikTok's official Creator Profile Embed. TikTok controls whether that embed renders.
