# Tarot Milky Tea

Personal tarot, astrology and Symbolon readings. Production: https://tarot-site-topaz.vercel.app/

## Build and verify

- `npm ci`
- `npm run build`: builds client assets, renders the same React components to HTML for every route, then generates sitemap.xml, robots.txt and 404.html.
- `npm test`: validates raw HTML, metadata, schema, internal route links, product-prefill mapping and analytics payloads.
- `npm run lint`
- `npm run preview -- --host 0.0.0.0`: serves the production output locally.

`src/pages.js` owns canonical public routes and metadata. `src/data.js` owns service IDs, prices, formats, delivery windows and Google Form option text. Every route uses the same product records. Do not add a generic SPA rewrite: unknown paths must return 404, not the homepage.

The build timestamp is passed to the first client render to prevent hydration mismatches. Browser-only state (hash and reduced motion) is applied after hydration. No-JavaScript visitors can read pages, compare all services and follow booking links.

## Booking

Product links include Google Forms’ observed `srd=true` continue-with-prefill parameter, avoiding a restored prior draft overriding the selected service. All 14 service buttons prefill `entry.930116636`. Exact option values were checked against the public form on December 3, 2026. Google Forms matches the entire label, not our service ID: changing an option in Forms requires updating its `formChoice` in `src/data.js` in the same release. Do not infer labels from marketing headings.

The existing form includes legacy wording (`Their True Feelings`, `BEST SELLER`, `Stay/Go Verdict`). This release preserves exact labels for working prefill, does not assert these as new site claims, and explains the $35 scope on the relationship page. Deep Dive card count now matches the form's 10 cards.

Requests are not payments. The existing flow remains: request → Charlotte's PayPal invoice within 12 hours → confirmed payment → delivery within the service window.

## Measurement

The existing GTM-PC33L9KD container is retained. Application code pushes only:

- `view_reading`: once per service per page load, after at least 50% of the card enters the viewport.
- `select_reading`: a service booking link is activated.
- `begin_request`: a Google Form link is activated.

Payload allowlist: `event`, `service_id`, `value`, `currency`. No customer email, question, birth details, query parameters or freeform input is sent by these events. GTM/GA4 delivery must be verified separately in the connected account; a dataLayer push is not proof of analytics collection.

`request_submitted`, `invoice_sent`, `payment_confirmed`, `reading_delivered` are intentionally NOT emitted by website clicks. A later Forms-response / order-ledger / PayPal integration must confirm those actual stages. Use opaque order IDs and stable service IDs; do not count `begin_request` as a sale or form submission.

## Seasonal content

The 2027 offer's existing deadline is January 31, 2027. The bonus applies only to requests by December 15, 2026, 11:59 p.m. ET. The homepage updates its bonus display after hydration. Rebuild/review static seasonal content at the bonus and booking deadlines; retain the year-ahead URL with an accurate closed-booking state after the offer closes.

The sample is explicitly fictional and illustrative, not a client result or a full paid report. Do not turn it into a testimonial. Existing testimonials and prices are preserved.
