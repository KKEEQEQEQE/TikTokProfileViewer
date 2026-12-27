# TokView

A lightweight public TikTok profile viewer interface.

## Current status

The first commit contains the responsive frontend only. Search currently validates a username and updates the preview; it does not retrieve TikTok data yet.

## Planned architecture

- Static frontend hosted on GitHub Pages.
- A small server-side adapter only if a lawful, reliable public data source requires it.
- Clearly label unsupported or unavailable sections.
- Never expose API keys in frontend code or commit secrets to this repository.

## Data and privacy

This project is intended for public information that is legitimately accessible. It does not attempt to access private accounts, bypass login/access controls, or retrieve restricted data.

## Run locally

Open `index.html` in a browser.
