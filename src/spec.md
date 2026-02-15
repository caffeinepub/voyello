# Specification

## Summary
**Goal:** Replace the greeting-demo scaffold with a complete Voyello MVP full-stack carpooling app featuring authenticated profiles and real ride offer/discovery and join-request flows backed by a persistent canister API.

**Planned changes:**
- Implement a real backend API in `backend/main.mo` with stable in-canister storage for core entities (user profiles, ride offers, join requests, and ride status lifecycle) and authorization enforced via caller.
- Update the UI to provide end-to-end authenticated flows using the existing Internet Identity hook: login/logout controls and a functional Profile create/edit experience persisted to the canister.
- Convert the Rides page into a fully working experience: create ride offers, browse/search rides, request to join rides, manage incoming join requests (accept/reject), and display ride/request status transitions with loading/empty/error states.
- Update the Home page to focus on real app entry points (Find a Ride / Offer a Ride / View My Rides) and show at least one real data-backed summary for signed-in users, with clear loading/empty/error states.
- Add project-level developer documentation (README or equivalent) with step-by-step commands to run locally and deploy, including expected URLs and troubleshooting notes.

**User-visible outcome:** Users can log in with Internet Identity, create and edit their profile, offer rides, find and search rides, request to join rides, and (as a driver) accept/reject join requests and update ride statuses—all through a functional UI backed by a persistent, authorization-enforced canister API, with clear English loading/error states and setup documentation for local run/deploy.
