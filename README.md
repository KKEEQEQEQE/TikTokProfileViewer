# TokView

A TikTok public-profile viewer hosted entirely on GitHub Pages.

## GitHub-only API

GitHub Pages can host static JSON endpoints, but it cannot run a live backend or proxy requests. These endpoints are therefore static:

- `/api/health.json` — API status.
- `/api/capabilities.json` — supported and unsupported data access.

A live arbitrary-username profile API needs a permitted data provider or TikTok account-owner OAuth. GitHub Actions can automate repository tasks, but it is not an always-on HTTP API server.

## Current website functionality

The frontend accepts a TikTok username and attempts TikTok's official Creator Profile Embed. TikTok controls whether the embed renders.

## Data access limitations

- TikTok's official Display API requires the account owner to authorize the app; it is not an arbitrary public-username lookup API.
- The official embed and video oEmbed are not a general-purpose profile-data API.
- This project does not scrape TikTok, use session cookies, bypass access controls, or invent unavailable data.
- Reposts, Stories, and follower/following lists are not available through the official public embed.
