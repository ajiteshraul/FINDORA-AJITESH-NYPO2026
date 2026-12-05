# FINDORA — Quick Submission & Live Demo Guide

## What to submit

Submit the **entire FINDORA project folder** or the provided `FINDORA-FINAL.zip`. Do not submit only `index.html`: the CSS, JavaScript, assets, service worker and server files are required.

## One-minute launch

1. Extract the ZIP.
2. Double-click `start.bat` (Node.js 20+ required).
3. Wait for the browser to open `http://localhost:4173`.
4. Start on the Overview dashboard.

## Suggested 90-second presentation

> FINDORA is an intelligent virtual lost-and-found network designed for schools and communities. It helps people report missing belongings, discover found items and reconnect belongings with their owners. Users can publish lost or found reports with descriptions, locations, dates and optional photographs. The Explore board supports search and filtering. FINDORA Smart Match compares item names, categories, descriptions, identifying traits, locations and dates to calculate a match confidence score. A match is only a suggestion, so the owner must submit a claim and provide a private identifying detail. The claim can then be reviewed, and the item can be marked returned after a safe handover. The dashboard and recovery history update as the workflow progresses.

## Live demo sequence

- **Smart matches:** show the preloaded blue bottle and calculator matching scenarios.
- **Explore:** search `bottle`, then demonstrate a category filter.
- **Claim:** open the found bottle, submit a claim with a private identifying feature.
- **Review:** open My claims, review and accept the claim.
- **Return:** confirm the return and show Recovery history.
- **Persistence:** refresh the browser and show that the return remains recorded.

## Verification

Run `npm test` in the project folder. The current automated suite should report six passing tests.

## Important technical note

This build is a fully interactive local demonstration/PWA. It persists records in the same browser profile. It is not a deployed public cloud service and does not provide real multi-user authentication or cross-device synchronisation. State this accurately if asked by evaluators.
