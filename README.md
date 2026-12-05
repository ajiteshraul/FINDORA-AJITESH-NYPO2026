# FINDORA — Intelligent Virtual Lost & Found Network

**Tagline:** Lost Something? Let's Bring It Home.  
**Track:** Junior Track — Virtual Lost & Found Board  
**Build:** 2.0.0 · Responsive web application + installable PWA

FINDORA is a working school/community lost-and-found application. It lets a user report lost and found belongings, browse and filter active reports, discover possible matches through a weighted similarity engine, submit an ownership claim, review the claim in the demonstration workflow, and record an item return.

## Run FINDORA (Windows)

1. Extract the complete `FINDORA` folder.
2. Install Node.js 20 or newer from the official Node.js website if it is not already installed.
3. Double-click **`start.bat`**.
4. The app opens at **http://localhost:4173**.
5. For PWA installation, use the browser's Install app option (Chrome/Edge). The app must be served from localhost or HTTPS; do not open the HTML file directly.

Alternative terminal commands:

```bash
npm start
```

Then visit `http://localhost:4173`.

## Main features

- **Dashboard:** live counts calculated from the records currently stored in the browser.
- **Lost and found reporting:** validated forms, optional JPG/PNG/WebP photo (max 1.5 MB), date, location, category, colour, brand and identifying details.
- **Explore board:** text search across names, categories, descriptions, locations, brands and colours; lost/found and category filters; newest/oldest sorting.
- **FINDORA Smart Match™:** local weighted matching using item name (25%), category (15%), description (20%), colour/brand/identifying traits (15%), location (15%) and date proximity (10%). Scores of 80%+ are strong; 50–79% are possible. It never proves ownership.
- **Owner / Finder demo sign-in:** a role-selection login screen lets evaluators enter as an Owner (report lost items and submit claims) or Finder (report found items and review incoming claims). Use Switch role to move between demo perspectives in the same browser. This is a role-play demonstration, not real authentication.
- **Claims:** Owners submit a claim with a private identifying detail; Finders review it, accept or reject it, and record a return after a real-world handover.
- **Notifications:** report, match, claim and return activity; mark one or all notifications as read.
- **My reports:** view, edit and delete reports created in the current browser profile.
- **Recovery history:** returned items remain available in the recovery log and disappear from active listings.
- **Profile and preferences:** editable local display name/email, light/dark theme, JSON backup export/import and demo reset.
- **PWA:** manifest, application icons, service worker and cached app shell for offline reopening after the first successful load.
- **Responsive/accessibility basics:** mobile layout, semantic controls, labels, focusable actions and reduced-motion styling.

## Demonstration flow (ready for judging)

The app seeds eight clearly identified sample records. Two pairs are designed to demonstrate matching immediately:

1. Open **Smart matches**. The blue water bottle pair and scientific calculator pair should appear as potential matches.
2. Open **Explore items** and search for `bottle` or filter by `Water Bottles`.
3. Open the found bottle listing and choose **This Is Mine** (or use the Smart Match action).
4. Enter a private identifying detail in the claim form and submit.
5. Open **My claims**, choose **Review**, and accept the claim.
6. Confirm the item return in the follow-up confirmation.
7. Open **Recovery history** and the dashboard to see the updated state.
8. Refresh the page. Browser data should remain saved.

To demonstrate a fresh report, use **New report**, choose Lost or Found, complete the required fields and publish. A new report is compared automatically with existing active reports.

## Automated checks

Run:

```bash
npm test
```

The included Node test suite checks sample-data initialisation, both sample Smart Match scenarios, exclusion of returned items, JavaScript syntax, and successful HTTP delivery of the app shell and key assets.

## Data, deployment and honest scope

This submission is a **complete local demonstration/PWA**, not a public multi-user cloud service. User data is stored in that browser's `localStorage`. It persists after refresh on the same browser/profile, but does not synchronise across different devices or users. The Owner/Finder role selector is a demonstration identity, not secure sign-in. Claim review is a simulated workflow within the local workspace; it is not server-enforced role-based access control. Do not enter real phone numbers, addresses, student ID numbers, passwords or sensitive personal information.

A public school-wide rollout needs a hosted backend/database, secure authentication, server-side authorisation, private claim records, secure image storage, abuse reporting/moderation, backups and HTTPS. Do not describe the local demonstration as already providing those services.

## Project structure

The submission uses the requested standalone entry files `index.html`, `style.css` and `script.js` at the project root. The JavaScript entry point loads the smaller feature modules from `js/` in dependency order.


```text
FINDORA/
├── index.html          # Main application page
├── style.css           # Main stylesheet (root-level, as specified)
├── script.js           # JavaScript entry point / module loader
├── start.bat           # Windows launch shortcut
├── server.mjs          # Local development server
├── package.json
├── manifest.webmanifest
├── sw.js                # Offline/PWA service worker
├── README.md
├── SUBMISSION_GUIDE.md
├── test.mjs
├── js/
│   ├── app.js           # Screens, forms and interactions
│   ├── storage.js      # Local data and persistence
│   └── matching.js     # FINDORA Smart Match™ engine
└── assets/
    ├── favicon.svg
    ├── icon-192.png
    └── icon-512.png
```

## Backup

Use **Profile & settings → Export backup** before clearing browser data. Use **Import backup** to restore a FINDORA JSON backup. The reset option restores the original sample workspace.
