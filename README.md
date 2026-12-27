# TokView

A lightweight public TikTok profile viewer hosted on GitHub Pages.

## Current functionality

- Accepts a TikTok username.
- Loads TikTok's official Creator Profile Embed for that profile.
- The official embed can show creator profile information, follower metrics, and up to 10 recent videos when TikTok permits embedding.

## Important limitations

- TikTok says private accounts and underage accounts cannot be embedded.
- The official embed does not provide reposts, Stories, or lists of followers/following.
- This project does not scrape TikTok, bypass access controls, or invent unavailable data.

## Future API integration

TikTok's Display API can return profile information and recent videos for the TikTok account owner after that person authorizes the app. It requires TikTok developer approval and server-side token handling. It is not an arbitrary-username lookup API.

## Run locally

Open `index.html` in a browser.
