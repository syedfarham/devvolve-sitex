# Case studies archive

This is a local design prototype, not a WordPress admin feature yet. The Case studies navigation link points to `#case-studies`, between Services and Our Approach.

## Add a study

Edit `case-studies-data.js` and append a record to `caseStudies`. Use a unique `id`. The filter buttons, index, previous/next navigation and counter derive from this list, with no fixed project limit in the code.

- `category`: the filter label (e.g. Commerce, Campaigns, Discovery).
- `cover`: `commerce`, `campaign` or `discovery`, choosing the cover palette and fallback illustration.
- `coverImage`: optional local image URL relative to the page, such as `assets/project-name.webp`. The image fills the front cover; use an approximately 4:5 image and check its crop.
- `coverWords`: two short lines for the illustrative fallback cover.
- `preview`: keep `true` for design examples. Set `false` only for an approved real case study.
- `title`, `shortTitle`, `discipline`, `summary`: project overview and gallery captions.
- `challenge`, `approach`, `deliverables` (array), `outcome`: the story shown in the detail dialog.

Use approved client names/assets and substantiated outcomes. Include baseline, timeframe and evidence for metrics. Do not convert preview copy into apparent client claims just by changing the preview flag.

Replace or remove preview records as real stories become available, and update the section's `.case-footnote` in `index.html` to reflect the published contents. No real case studies have been provided at this stage.

## Interaction and accessibility

Project volumes are CSS 3D objects with front/back faces, a spine and a page block. This gallery does not need an additional WebGL canvas. Pointer movement changes perspective; native buttons and left/right arrow keys browse records. Touch users can swipe horizontally or use the arrow buttons. There is no automatic rotation or forced scrolling. Global pause and OS reduced-motion preferences suppress motion.

The decorative covers are hidden from assistive technology; the selected title and summary remain native text. The detail dialog supports Escape, an explicit close button, focus containment and focus return. Without JavaScript, a preparation notice is shown.

## WordPress integration later

Map these fields to a Case Study content type and a service/category taxonomy. The gallery can then read published records instead of this local module. This CMS integration, image uploads and admin editing have not been implemented in the prototype.
