# Travel Plan It — project instructions

## Purpose and priorities

Read README.md and docs/PROJECT-BRIEF.md, docs/PHASE-1.md and docs/BRAND.md before implementing. Consult docs/SUPPLIERS.md for integrations and docs/ROADMAP.md for sequencing.

Build a human-led tailor-made travel brand with an initial Asia specialism. The first deliverable is the supplier-facing public holding page. Phase 1 is enquiry-led; live booking and payments belong to later phases.

The current task establishes documentation only. Subsequent implementation should follow the user's requested scope. Do not treat a roadmap entry as an instruction to activate a paid service or publish a site.

## Architecture

- Proposed default: Astro + TypeScript, static pages and minimal client-side JavaScript. Use interactive islands for the trip form where needed.
- Keep page content, UI components, enquiry validation and external-service adapters separate. Route all credentials and supplier calls through server-side code.
- Suggested structure: src/pages/, src/layouts/, src/components/, src/content/, src/lib/validation/, src/lib/server/ and public/images/. Keep docs/ outside public/.
- Store business contact details, launch state and approved protection wording centrally. Missing values must not produce fake contact links or public placeholder claims.
- Use one consistent enquiry schema that can later feed a chosen CRM. Do not build speculative flight booking integrations in Phase 1.

## Brand and content

- Preserve the name Travel Plan It. The Plan It/Planet idea is subtle and primarily typographic; do not render IT like a technology-company acronym.
- Use British English and the working proposition: “Tailor-made travel, built around you.”
- Lead with tailored journeys, Asia knowledge, complex itineraries and human expertise. Technology supports the consultant; it is not an autonomous travel adviser.
- Do not invent destinations served, prices, availability, reviews, team biographies, years of company trading or supplier relationships.
- Treat the proposed palette and draft copy as a starting point, not a finished logo or approved identity.
- Do not display ABTA, ATOL, TTA, Hays, Advantage or supplier marks, membership numbers or protection claims until the actual relationship and permitted wording are documented. A partner's employer credentials do not belong to Travel Plan It.

## Quality and data handling

- Use semantic HTML, keyboard access, visible focus, labelled inputs, accessible errors, descriptive image alternatives and reduced-motion support. Target WCAG 2.2 AA.
- Design mobile first; avoid layout shift, unnecessary frameworks and oversized images. Use licensed imagery and record its source.
- Validate enquiries on the server as well as the client. Include spam controls, length limits and safe error handling; never place enquiry content or contact details in analytics events or routine logs.
- Show success only after the enquiry is durably accepted by the chosen backend. Provide recovery on failure without silently losing entered data.
- Keep marketing opt-in separate from the trip enquiry. No preselected marketing consent. Do not request passports, payment details or exact birth dates in the initial brief.
- Keep confidential supplier terms and internal business planning out of public bundles and generated routes.

## Internal linking for advice and destination content

- Treat internal linking as part of writing or updating every advice, destination, itinerary and service page; do not leave useful related pages isolated.
- Add contextual links within the relevant paragraph or section whenever another Travel Plan It page explains a topic in more depth. For example, link airport-security and liquids references to the UK hand luggage guide, connection and departure-day references to the airport travel guide, and long-haul comfort references to the long-haul flight guide.
- Use descriptive, natural anchor text that tells readers what they will find. Prefer links in the body copy at the point of relevance over relying only on a generic “related articles” list or footer links.
- Cross-link in both directions where it genuinely helps the reader, updating existing related pages when a new guide is published.
- Before completing a content change, review the existing advice pages and relevant destination/service pages for linking opportunities. Only add links that are useful and contextually relevant; avoid forced links, repetitive keyword-rich anchors and excessive linking.
- Use the site's canonical internal paths and preserve trailing-slash conventions used by the surrounding code.

## New holiday itinerary pages and enquiry prefilling

- Every new bookable-*idea* / twin-centre itinerary page must link its enquiry CTAs to `/plan-my-trip/?trip=<slug>`, adding `&tier=<tier-id>` when a visitor selects an accommodation tier. These remain enquiries, not confirmed bookings.
- When introducing a new itinerary in `website/lib/trip-ideas.ts`, add the matching slug to the recognised `tripPrefills` in `website/app/plan-my-trip/trip-form.tsx`. Provide accurate destination, trip style, duration, a clear indicative-quotation note and accommodation descriptions for each published tier, using the itinerary's actual details rather than inventing prices, availability or hotels.
- Verify the main enquiry CTA and *every* tier CTA prefill the correct, editable fields. Also verify direct visits to `/plan-my-trip/` remain blank and unknown trip/tier parameters are safely ignored. Keep the existing validated submission flow and privacy safeguards.

## Verification and documentation

Run the actual project build and available type/lint checks once implemented. Verify holding-page links, mobile layout and keyboard navigation. For the enquiry engine test validation, success, backend failure, repeated submission and lead receipt. Test useful outcomes rather than mirroring implementation.

Update README with real setup/deployment instructions and update the relevant brief when an agreed decision changes. Report what changed, what was checked and what remains pending. Preserve existing user work.
