# Baker Health website: design handoff

Source: the Claude design project "BH WEBSIT FINAL", copied 2026-12-09.
These are design prototypes to rebuild in the target site, not production code.

## What is here
- `design/`: all 80 `.dc.html` files (79 pages plus the shared `SiteNav` header) with every image, video and font they use. Page files are unchanged.
- `screenshots/desktop` (1440px) and `screenshots/mobile` (390px): full-page reference of every page. Scroll animations are shown in their finished state.
- `tokens.css`: light and dark color variables. `design/Design System.dc.html` is the full style guide.
- `link-map.json`: links in the design that point to a file name that does not exist, with the matching page.
- `design/doctors-build/data.json`, `design/locations-build/data.json`, `design/services-build/data.json`: structured page content, useful for templates or custom post types. Where a page and its data differ, follow the page.

## Preview
    cd design
    python3 -m http.server 8000
Open http://localhost:8000/Homepage.dc.html. Needs internet (React loads from unpkg). Opening the files by double-click does not work, because the header is loaded from a separate file.

## Reading a .dc.html file
- Markup is inside `<x-dc>`, with inline styles. Page-level CSS is in `<helmet>`.
- `{{ name }}` is filled by `renderVals()` in the script at the bottom. `<sc-for>` is a loop, `<sc-if>` a condition.
- `<dc-import name="SiteNav">` is the shared header. `style-hover` is a hover style.
- `support.js` is only the preview runtime. Do not ship it.

## Build notes
- Responsive changes are mostly in JavaScript (`window.innerWidth`, commonly at 560, 700, 760 and 1100px) and `clamp()`. Rebuild them as CSS media queries.
- Scroll reveals use CSS `animation-timeline: view()`. Make content visible by default so it never stays hidden in browsers without support. Keep the reduced-motion rules.
- Fonts are self-hosted in `design/f/`: the main ones are Instrument Sans and Instrument Serif.
- Photos are full-size PNGs (up to 4 MB). Convert to WebP or AVIF with responsive sizes.
- Templates: one doctor, one location and one service template cover most pages.
- Forms (Contact Us, Careers, In The Press, Workplace Wellness) are visual only and need a real backend.

## Decide before building
1. Several pages exist in more than one version. Nothing in the project marks which is final:
   - Contact Us, Careers, In The Press, Workplace Wellness, Membership: each also has a "Live Text" version. Membership also has "v2" and "previous"; Workplace Wellness has "previous".
   - Our Story / Our Story v2
   - Primary Care / Primary Care Service; Pediatric Care / Pediatric Care Service; Weight Loss Program / Weight Loss Service; Womens Hormone Replacement Therapy / Womens HRT Page v2
   - Dr Zeyad Baker and Dr. Iyad Baker: original and v2
   - Manhattan / Location page final design (both Upper West Side)
   - "Design System copy" is identical to "Design System"
2. Placeholder links still need real URLs: `[RSVP-URL]`, `[sign-up-form-URL]`, `[class-schedule-URL]`, `[studio-page-URL]`, `[App-Store-URL]`, `[Google-Play-URL]`.
3. Linked but never designed: Baker Vitamins, Baker Health App Screens.

## Not included
Unused uploads, social posts, old photo versions, scratch exports and vitamin product images. No page uses them; they remain in the design project.
