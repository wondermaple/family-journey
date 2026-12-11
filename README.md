# 團圓同行 · Our Family Journey

Live website: https://wondermaple.github.io/family-journey/

A Traditional Chinese / Simplified Chinese / English family trip planner for 23 January–20 February 2027, with lunar dates, itinerary search, stays, travellers, wishes and guest meal invitations.

## Public and private editions

The GitHub Pages URL serves a self-contained public trip overview and wishlist. It
does not request the hosted app for login or trip data when opening, searching,
switching language or viewing a venue. It needs a connection to GitHub Pages on
first visit; outside links need their own connection. Family access, optional
wish submissions, and the separate meal invitation page remain live services.

To update the public wishlist, edit the reviewed venue entries in
`lib/public-wishlist.json` and, where applicable, the editorial content or
photos in `lib/public-wish-*.ts` and `github/public/wish-photos/`. Keep only
public venue titles, region and category metadata in the list. Never copy the
live trip payload into the public repository: private itinerary, stays, names,
meal requests, private appointments, notes and credentials do not belong here.
For shared itinerary headlines, maintain the curated, audience-approved dates and
plain-text summaries in `lib/public-itinerary.json` and planned public stops
in `lib/public-day-details.ts`. Exclude personal names,
booking references, private locations and notes, flight numbers and times.
Rebuild and publish the updated Pages files. Visitors refresh the **same URL**
after publication; private edits are not automatically made public.

## Website development

Use Node 22.13 or newer. Run `npm install`, then `npm run build`. Commit source changes together with the regenerated `docs/` folder. GitHub Pages serves `main` → `/docs`. No credentials or private database seed are included here.

Backend code and shared records remain in the existing hosted app. Do not replace the backend with browser-local storage: family edits must stay shared across devices.
