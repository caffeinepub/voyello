# Specification

## Summary
**Goal:** Clean up the Voyello homepage, remove the Settings page in favor of a theme toggle, add a comprehensive footer, create a dedicated Privacy & Legal page, and add CTA buttons to the hero section.

**Planned changes:**
- Remove the active rides section (list, skeleton states, related imports/queries) from the HomePage, keeping the hero and feature highlights intact
- Add a "Download App" button (with download icon, links to placeholder app store URL) and a "WhatsApp Bot" button (with WhatsApp icon, opens `https://wa.me/placeholder` in a new tab) to the hero section
- Create a new `PrivacyLegalPage` at route `/privacy-legal` with sections for Privacy Policy, Terms of Service, Data Security, Cookie Policy, and Legal Disclaimers; remove legal content from SettingsPage
- Remove the SettingsPage and its `/settings` route; replace the settings navigation link in AppLayout (header and mobile bottom nav) with a dark/light theme toggle that uses existing CSS variables and persists to localStorage
- Replace the minimal footer in AppLayout with a multi-column responsive footer containing: Company (logo, tagline, description), Founders (placeholder names/roles), Products (Rides, Ride Pods, Commute Planner links), Social Media (X, LinkedIn, Instagram, Facebook icons with placeholder links), Contact Us (placeholder email/phone), Customer Support (FAQ, Help Center, Report an Issue links), and Legal (link to `/privacy-legal` and Terms of Service)

**User-visible outcome:** Users see a cleaner homepage with prominent app download and WhatsApp CTA buttons, can toggle between light and dark themes from the nav, browse a dedicated Privacy & Legal page linked from a rich multi-column footer, and no longer see a Settings page.
