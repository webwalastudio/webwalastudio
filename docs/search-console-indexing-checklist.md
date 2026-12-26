# Search Console: Request Indexing Checklist

Context: on 2026-10-05, 30 of 33 pages were stuck at **"Discovered – currently not indexed"**. The fix (PR #3) now puts full page content in the HTML. These steps ask Google to recheck the pages.

**How to request indexing for one URL:** paste it into the "Inspect any URL" bar at the top of Search Console → Enter → **Request indexing** → wait 1–2 min → **Got it**. Google allows about 10 a day; if you see "Quota exceeded", continue the next day. Skip any URL that already says "URL is on Google".

## Done — 2026-10-05

- [x] Validate fix on "Discovered – currently not indexed" (Indexing → Pages)
- [x] Resubmitted `sitemap.xml` (Sitemaps)
- [x] Requested indexing:
  - [x] https://www.webwalastudio.com/
  - [x] https://www.webwalastudio.com/services/medical-clinics
  - [x] https://www.webwalastudio.com/services/salons-spas
  - [x] https://www.webwalastudio.com/services/schools-institutes
  - [x] https://www.webwalastudio.com/locations/gurugram
  - [x] https://www.webwalastudio.com/blog/website-cost-india-2026
  - [x] https://www.webwalastudio.com/blog/master-salon-bengaluru-website-launch

## Progress — 2026-10-08

- **Indexed: 3 → 5.** Indexed so far: the homepage, `/blog/website-cost-india-2026`, `/blog/master-salon-bengaluru-website-launch` (all crawled Oct 5 after the manual requests), plus `/blog/gst-billing-small-business-websites` and `/services/law-firms` (crawled Aug 23).
- **Discovered – currently not indexed: 30 → 27**, validation **Started**.
- **Crawled – currently not indexed: 1** — `/locations/gurugram`. Cause: the 5 location pages were near-identical templates (only ~76 words unique per city). Fixed in PR #6 — each city page now has its own areas, industries, how-we-work notes, related guides, and FAQs (Gurugram: 585 unique words).
- [x] Re-requested indexing for https://www.webwalastudio.com/locations/gurugram after PR #6 went live
- [x] Re-request the other 4 location pages. They were requested in batches 2–3 (Oct 6–7), *before* PR #6 changed their content, so Google may have fetched the old template version. *(Done 2026-10-14.)*
  - [x] https://www.webwalastudio.com/locations/delhi
  - [x] https://www.webwalastudio.com/locations/noida
  - [x] https://www.webwalastudio.com/locations/faridabad
  - [x] https://www.webwalastudio.com/locations/ghaziabad

## Batch 2 — 2026-10-06 (Tuesday) ✅ done

- [x] https://www.webwalastudio.com/locations/delhi
- [x] https://www.webwalastudio.com/locations/noida
- [x] https://www.webwalastudio.com/services/restaurants-cafes
- [x] https://www.webwalastudio.com/services/ecommerce-stores
- [x] https://www.webwalastudio.com/services/corporate-business
- [x] https://www.webwalastudio.com/services/ca-accounting-firms
- [x] https://www.webwalastudio.com/services/law-firms
- [x] https://www.webwalastudio.com/services/real-estate-builders
- [x] https://www.webwalastudio.com/faq
- [x] https://www.webwalastudio.com/blog

## Batch 3 — 2026-10-07 (Wednesday) ✅ done

- [x] https://www.webwalastudio.com/locations/faridabad
- [x] https://www.webwalastudio.com/locations/ghaziabad
- [x] https://www.webwalastudio.com/services
- [x] https://www.webwalastudio.com/locations
- [x] https://www.webwalastudio.com/blog/salon-spa-website-online-booking
- [x] https://www.webwalastudio.com/blog/how-to-pick-right-web-designer *(merged into the agency-questions guide on 2026-10-14; now redirects)*
- [x] https://www.webwalastudio.com/blog/where-to-hire-web-designer
- [x] https://www.webwalastudio.com/blog/signs-clinic-needs-new-website
- [x] https://www.webwalastudio.com/blog/school-website-gurugram-checklist
- [x] https://www.webwalastudio.com/blog/choosing-web-design-agency-questions

## Check progress — 2026-10-12 ✅ (checked 2026-10-14)

- [x] Indexing → Pages: is the **Indexed** count rising from 5 (Oct 8)? **Yes — 11 indexed, 22 not indexed.**
- [x] Is the "Discovered – currently not indexed" validation status moving? **Still Started; 27 → 21 pages.**
- [x] Has `/locations/gurugram` left "Crawled – currently not indexed"? **Yes.**
- [x] Are any other pages under "Crawled – currently not indexed"? **Yes, one: `/blog/how-to-pick-right-web-designer` (crawled Oct 10)** — see below.

## Progress — 2026-10-14

- **Indexed: 5 → 11.** Not indexed: 22 (21 "Discovered – currently not indexed", validation Started; 1 "Crawled – currently not indexed").
- **Crawled – currently not indexed: `/blog/how-to-pick-right-web-designer`.** Cause: it duplicated the already-indexed `/blog/choosing-web-design-agency-questions` almost point for point. Fixed in PR #8 — merged into one guide ("How to Choose a Web Design Agency", ~1,380 words) at the indexed URL; the old URL 308-redirects to it. Expect the old URL to move to **"Page with redirect"** — that's correct; do **not** click Validate fix on that row.
- [x] Requested indexing (2026-10-14):
  - [x] https://www.webwalastudio.com/blog/choosing-web-design-agency-questions (merged guide)
  - [x] 4 location pages (see the Oct 8 to-do above)
  - [x] https://www.webwalastudio.com/blog/how-long-website-launch-timeline
  - [x] https://www.webwalastudio.com/blog/website-maintenance-what-needs-updating
  - [x] https://www.webwalastudio.com/blog/ecommerce-checklist-small-retailers-ncr
  - [x] https://www.webwalastudio.com/blog/restaurants-online-ordering-website
  - [x] https://www.webwalastudio.com/blog/website-cost-india-vs-usa-canada-uae

Every page in the sitemap has now been requested at least once (`/blog/gst-billing-small-business-websites` was already indexed). Only re-request a page from here on if its content changes substantially.

## Check progress — 2026-10-21 ✅ (checked 2026-10-20)

- [x] Indexing → Pages: is the **Indexed** count rising from 11? **Only to 12** — slower than hoped (see below).
- [ ] Has the "Discovered – currently not indexed" validation moved from Started to **Passed**? **Still Started; 21 pages.**
- [ ] Has `/blog/how-to-pick-right-web-designer` moved to **"Page with redirect"**? Not shown yet — check next time.
- [x] Any new pages under "Crawled – currently not indexed"? **No — 0.** Both content fixes (PR #6, PR #8) worked.

## Progress — 2026-10-20

- **Indexed: 11 → 12.** Not indexed: 21, all "Discovered – currently not indexed" (validation Started). "Crawled – currently not indexed": **0**.
- The remaining 21 are waiting in Google's crawl queue — not a content or technical problem. Re-requesting them won't help. The fix is links from other sites, which make Google crawl the site more often.
- External links so far:
  - [x] Vrise Global footer credit live — "Website by Webwala Studio" → https://www.webwalastudio.com/ (dofollow; rendered by JavaScript, so Google may take longer to see it)
  - [x] ~~FeX Alloys, Master Salon footer credits~~ — clients declined. For future projects, put the credit line in the quote upfront.
  - [x] Instagram bio links to webwalastudio.com (nofollow, but sends visitors)
  - [x] Google Business Profile reviewed: verified, 5.0 from 3 reviews (one per client, all replied), areas served "Gurugram and nearby areas", phone matches the site
- Business Profile to-dos:
  - [ ] Edit services: add the 8 industries that have service pages
  - [ ] Service area: list Gurugram, Delhi, Noida, Faridabad, Ghaziabad (the map currently highlights east Delhi/Ghaziabad)
  - [ ] Add 3–5 photos of client sites
  - [ ] Post weekly (project screenshot or blog link)
  - [ ] Optional: website link with `?utm_source=google&utm_medium=organic&utm_campaign=gbp` to track profile visits in GA4
  - [ ] Send the **Ask for review** link to each new client on launch day
- Directory and profile links (one or two a week):
  - [ ] Clutch
  - [x] GoodFirms *(approved 2026-12-08: https://www.goodfirms.co/company/webwala-studio, added to `sameAs` in `index.html`)*
  - [ ] Justdial
  - [ ] Sulekha
  - [ ] DesignRush or Behance (3 projects as case studies)

## Check progress — 2026-10-27 ✅ (checked 2026-10-26)

- [x] Indexing → Pages: is the **Indexed** count rising from 12? **Yes — 19 indexed, 14 not indexed.**
- [ ] Has the "Discovered – currently not indexed" validation moved from Started to **Passed**? **Still Started; 21 → 14 pages.**
- [ ] Has `/blog/how-to-pick-right-web-designer` moved to **"Page with redirect"**? **Not shown** — the report lists only 1 reason. Check the URL with URL Inspection next time.
- [x] Any new pages under "Crawled – currently not indexed"? **No — 0.**

## Progress — 2026-10-26

- **Indexed: 12 → 19** (biggest jump so far — 7 pages in 6 days). Not indexed: 14, all "Discovered – currently not indexed" (validation Started). "Crawled – currently not indexed": **0**.
- Total is still 33 pages (19 + 14), so nothing has dropped out of the report.
- Nothing to re-request — keep working through the Business Profile and directory to-dos above; they're what speeds up the last 14.

## Check progress — around 2026-11-02 (checked 2026-11-18)

- [ ] Indexing → Pages: is the **Indexed** count rising from 19? At this pace, expect 25+. **Only to 21 — 12 not indexed.**
- [ ] Has the "Discovered – currently not indexed" validation moved from Started to **Passed**? **Still Started; 14 → 12 pages.**
- [ ] URL Inspection on `/blog/how-to-pick-right-web-designer`: does it show **"Page with redirect"** (or "URL is not on Google" with the redirect target indexed)? Either is fine. **Not checked.**
- [x] Any new pages under "Crawled – currently not indexed"? **No — 0.**

## Progress — 2026-11-18

- **Indexed: 19 → 21** in 23 days. Not indexed: 12, all "Discovered – currently not indexed" (validation Started). "Crawled – currently not indexed": **0**.
- **Indexing has slowed right down.** Oct 20–26 added 7 pages in 6 days; since then it's added 2 in 23 days, and the chart has been flat since about Oct 28. "Discovered" means Google knows the URLs but hasn't spent crawl time on them — the site doesn't yet have enough outside links for Google to crawl it often. That's the same diagnosis as Oct 14, and none of the external-link to-dos above have been done since.
- Still no content or technical problem: nothing has moved to "Crawled – currently not indexed", and nothing has dropped out.
- Site changes today (not in this report yet): new post `/blog/ca-firm-website-icai-guidelines` (34 URLs once Google picks it up); interactive design refresh shipped (no change to URLs, headings or copy).
- Next actions, in order — this is what moves the last 12:
  - [x] URL Inspection → **Request indexing** for `/blog/ca-firm-website-icai-guidelines` *(done 2026-11-18)*
  - [ ] Click the "Discovered – currently not indexed" row and note which 12 URLs are waiting (likely mostly blog posts, which are only linked from `/blog`)
  - [ ] Business Profile: add the 8 industry services and the 5 NCR service areas (see Oct 14 to-dos)
  - [ ] Business Profile: post this week with a link to the CA-firm post
  - [ ] Directories: Clutch and GoodFirms this week, Justdial and Sulekha next week

## Check progress — around 2026-11-25 (checked 2026-12-06)

- [x] Indexing → Pages: is the **Indexed** count rising from 21? **Only to 22. 12 not indexed.**
- [x] Is `/blog/ca-firm-website-icai-guidelines` indexed? **Yes: position 7.5, 4 clicks, 147 impressions.**
- [ ] Has the "Discovered – currently not indexed" validation moved from Started to **Passed**? **Still Started, 12 pages, unchanged since Oct 5.**
- [ ] URL Inspection on `/blog/how-to-pick-right-web-designer`: "Page with redirect" or "URL is not on Google" with the target indexed? **Not checked. Still listed in Performance (188 impressions, position 65.8).**
- [x] Any new pages under "Crawled – currently not indexed"? **No, 0.**

## Progress — 2026-12-06

**Search Console (Sep 5 – Dec 4, 3 months):** 27 clicks · 2.21k impressions · 1.2% CTR · average position 28.2. Indexed **22**, not indexed **12** (all "Discovered", none crawled). Core Web Vitals: no data (too little traffic). Breadcrumbs: 14 valid.

- **Clicks are mostly from people searching the brand name.** "webwala" 6 clicks (position 2.5), "web wala" 1 (5.4). Generic searches get impressions but no clicks: "hire a web designer" 179 impressions (position 28), "hire a website designer" 137 (34), "how to hire a web designer" 106 (41), "website creation maintenance update" 94 (27).
- **Top pages:** homepage 20 clicks / 388 impressions (position 5.2). CA-firm post 4 / 147 (7.5). `/blog/where-to-hire-web-designer` 1 / **990** (34.1), which is 45% of all impressions and the biggest opportunity. `/locations/delhi` 1 / 21 (5.3). `/locations/noida` (40.9) and `/locations/faridabad` (39.8) are buried.
- **The 12 "Discovered" URLs (none ever crawled):** `/services`, `/services/corporate-business`, `/services/ecommerce-stores`, `/services/medical-clinics`, `/services/real-estate-builders`, `/services/restaurants-cafes` (+2 more service pages not shown in the 10-row example), `/locations`, `/blog/restaurants-online-ordering-website`, `/blog/salon-spa-website-online-booking`, `/blog/website-cost-india-vs-usa-canada-uae`. Most of the money pages are missing from Google.
- **Cause:** the only links to the service pages were in the footer, plus the "back" links on their own child pages. Neither the homepage content nor the blog posts linked to them.
- **Fix: PR #16** (merged 2026-12-06). Each homepage service card links to its `/services/:slug` page, the section links to the `/services` and `/locations` hubs, and every blog post now ends with a "Related services" block (mapping in `src/data/blogMeta.ts`). Confirmed in the prerendered `dist/` HTML.
- [x] Requested indexing again for `/services`, the service pages, `/locations` and the 3 waiting blog posts, after PR #16 went live *(done 2026-12-07)*
- [x] GoodFirms listing submitted *(2026-12-07, waiting for admin approval)*. Profile 64%: Basics 9/10, Locations, Services and Clients & Industries done. Services: Web Design 50 / Web Development 40 / E-commerce 10. Portfolios are locked until approval. The 3 entries and JPGs are ready in `~/Desktop/goodfirms-portfolio/` (not in the repo).

### Google Analytics 4 (Sep 5 – Dec 5, property 539455024, open with `authuser=4`)

108 users (100 new) · 270 sessions · 531 views · 38% engagement rate · 54s average engagement · **3 key events**, all on `/`.

| Channel | Sessions | Engagement rate | Key events |
|---|---|---|---|
| Organic Search | 91 | 36% | 2 |
| Direct | 74 | 16% | 0 |
| Unassigned | 68 | 51% | 0 |
| Organic Social | 34 | 59% | 1 |
| AI Assistant | 2 | 100% | 0 |
| Referral | 1 | 100% | 0 |

- **India** 47 users, about 2 min engagement, all 3 key events. **US** 43 users, 2s engagement, which is mostly bots (Altoona, PA). Real audience: about 50–60 people in 3 months.
- **Pages:** `/` 346 views. `/blog` 57. `/faq` 19 (1m 12s). `/locations/gurugram` 13. Master Salon post 10 (**3m 40s**, so case studies hold attention). CA-firm post 8 (**6s**, so visitors arrive from Google and leave).
- **Tracking bug, fixed in PR #16.** Click events sent `{ source: ... }`. GA4 treats `source` as a traffic-source field, so "hero" and "floating_button" showed up as *session sources*, which probably caused much of the 68 Unassigned sessions. Renamed to `cta_location`. `trackEvent` in `src/lib/analytics.ts` now rejects reserved names at the type level.
- [x] GA4 Admin → Custom definitions → event-scoped dimension `cta_location` *(done 2026-12-07)*
- [x] Mark `whatsapp_click`, `phone_click` and `lead_form_submit` as key events (Admin → Events) *(done 2026-12-20. `whatsapp_click` was already marked; `lead_form_submit` was added via Create event → "Create with code" because it hadn't fired in 28 days)*
- [ ] Filter or ignore the US bot traffic when reading engagement numbers

### Next actions

- [ ] Client reviews: Google review now, and GoodFirms reviews now that the listing is live (start with Vrise Global)
- [x] GoodFirms *(approved 2026-12-08)*: 3 portfolio entries added (Vrise Global, FeX Alloys, Master Salon). Profile completion 81%; the remaining steps are reviews.
- [ ] GoodFirms: check Founded (2026?) and Employees ("Freelancer")
- [ ] Directories: Clutch, Justdial, Sulekha, DesignRush. Same name, phone and address everywhere
- [ ] `/blog/where-to-hire-web-designer`: improve it to move up from position 34 (990 impressions)
- [ ] CA-firm post: put a call to action (WhatsApp / book a call) near the top. 6s average engagement
- [ ] Business Profile to-dos from Oct 20 are still open (services, service areas, photos, weekly posts)

## Check progress — around 2026-12-09 (GA4)

- [ ] Reports → Engagement → Events → `whatsapp_click`: do `cta_location` values appear?

## Check progress — around 2026-12-14 (GA4)

- [ ] Traffic acquisition: is **Unassigned** shrinking? Are "hero" and "floating_button" gone as session sources?

## Check progress — around 2026-12-21 (Search Console)

- [ ] Indexing → Pages: is **Indexed** rising from 22? Are the service pages out of "Discovered – currently not indexed"?
- [x] Is GoodFirms approved? *(yes, 2026-12-08; 3 portfolio entries added the same day)*
- [ ] If the service pages are still "Discovered" after 3 weeks of internal links, the problem is crawl priority. More directory and backlink work is the only lever left.

## Progress — 2026-12-20 (GSC data last updated 2026-12-14)

- **Indexed: 22 → 24.** Not indexed **10**, all "Discovered – currently not indexed" (validation Started Oct 5, never crawled). "Crawled – currently not indexed": 0.
- **Newly indexed:** `/locations` and `/blog/website-cost-india-vs-usa-canada-uae`.
- **Still waiting (10):** `/services` plus 7 service pages (corporate-business, ecommerce-stores, medical-clinics, real-estate-builders, restaurants-cafes, salons-spas, schools-institutes), and 2 blogs (restaurants-online-ordering-website, salon-spa-website-online-booking). The service pages haven't moved 2 weeks after PR #16, so the remaining lever is outside links.
- **GSC last 28 days (Nov 21 – Dec 18):** 17 clicks · 864 impressions · 2% CTR · position 23.4. Clicks are still mostly brand ("webwala" 4/35).
- **GA4 last 28 days (Nov 22 – Dec 19):** 93 users, 107 sessions, 23% engagement. **China 42 users at 0s engagement** (bots, mostly the 68 "Direct" sessions), US 18 at 1s (bots). **India 24 users, 55% engagement, 34s**: the real audience.
  - Unassigned down to 12 sessions (was 68 in Sep–Dec). The `cta_location` fix appears to have worked.
  - Events: `whatsapp_click` 1, `consultation_open` 2, `google_profile_click` 2, `form_start` 1. Key events: 1.
  - CA-firm post 10 views, 12s (was 6s). Still needs a CTA near the top.

### CTA swap: WhatsApp first (from the day it deploys)

Traffic is too low for a 50/50 A/B test (about 24 real users a month), so this is a before/after comparison instead.
- **Before** (`cta_variant` "(not set)"): "Book consultation" in the hero and header; WhatsApp floating button and phone bar.
- **After** (`cta_variant` = `whatsapp_primary`): "Chat on WhatsApp" in the hero, header and mobile menu; "Book free consultation" floating button (desktop) and phone bar, next to Call Now.
- [x] GA4 Admin → Custom definitions → event-scoped dimension `cta_variant` *(done 2026-12-20, named "CTA variant")*
- [ ] After 4–6 weeks, compare (WhatsApp chats received + forms submitted) ÷ real India users, against the same length of time before the swap. Count real WhatsApp chats too; a click doesn't always mean a message was sent.

## Progress — 2026-12-26

- **Search Console indexing: no change since Dec 20.** Indexed **24**, not indexed **10** (all "Discovered – currently not indexed", validation still Started). "Crawled – currently not indexed": 0. `/services` and the 7 service pages are still waiting, 3 weeks after PR #16.
- **GSC last 28 days (to Dec 24):** 14 clicks · 895 impressions · 1.6% CTR · position 25.5. Clicks are still brand ("webwala" 4/35).
  - **Top pages:** homepage 9 / 123. CA-firm post 3 / 222. **`/locations/noida` 1 / 186** (Noida queries are new: "website design company in noida" 21, "web design agency noida india" 20, "web design agency noida" 17, "website development in noida" 14). `/locations/faridabad` 0 / 97, `/locations/ghaziabad` 0 / 82.
  - `/blog/where-to-hire-web-designer` has dropped out of the top 10 pages (990 impressions in Sep–Dec). The rewrite of it in the working tree hasn't been committed or deployed yet, so it can't be the cause. Look at its own numbers in Performance → Pages.
  - `/blog/how-to-pick-right-web-designer` (the redirected URL) still gets 65 impressions.
- **GA4 last 28 days (Nov 28 – Dec 25):** 99 users, 129 sessions. Events: `whatsapp_click` **7** (4 users), `consultation_open` 6, `google_profile_click` 4, `form_start` 3. Key-event spikes flagged on Dec 20 and Dec 23 (3 each).
- **GA4 last 7 days (Dec 19–25):** 21 users. India 8, US 6, China 4 (bots). Sessions: Direct 13, Organic 12, **Unassigned 12**, Organic Social 3.
  - `floating_button / (not set)` (8) and `hero / (not set)` (3) are back as session sources. **Not a code regression:** the repo and the live bundle (`index-DQcjFLEP.js` and its chunks) send no `source` param. Most likely cause: GA4 credits a returning visitor's *direct* session to their last non-direct source, so people (probably including us, testing from Gurugram) who were tagged with the bad source before Dec 6 keep carrying it. It should fade as those users stop returning; GA4's lookback is up to 90 days, so until about early March 2027.
- [ ] Exclude your own visits: GA4 Admin → Data streams → Configure tag settings → Define internal traffic (your IP), then activate the Internal traffic data filter. Your test clicks would also skew the WhatsApp-first comparison.
- [ ] Noida page is getting impressions at a low position: worth strengthening `/locations/noida` (Noida-specific copy and FAQs) now that Google is testing it.
