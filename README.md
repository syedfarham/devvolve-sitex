# DevVolve — one-page design preview

Run `node tools/preview.mjs` and open http://127.0.0.1:4173.

This is a responsive HTML/CSS/JS design prototype. It is not yet a WordPress theme or a deployed website. Three.js 0.180.0 is served locally from design/vendor (refresh with `npm install` then `npm run vendor`). Inter is requested from Google Fonts with a system fallback.

Includes the six confirmed services, an animated brand hero, dimensional service previews, expandable FAQs, mobile navigation, reduced-motion support, and a local-only enquiry brief preview/copy action. The contact form sends no email and stores no entries. It must be connected and validated during production integration.

The motion layer adds a bounded particle network, animated hero lighting and orbital paths, staggered viewport reveals, scroll-linked section borders , progress indication, animated FAQ opening/closing, pointer-responsive service cards. Native scrolling is preserved. The motion control cancels active effects; operating-system reduced-motion preferences disable movement. Canvas drawing stops while the hero is offscreen or the tab is hidden. Content remains visible without JavaScript.

The hero is now a real WebGL scene: beveled extruded angular forms, transmissive glass material, studio environment reflections, perspective camera, orbiting geometry, and a floor grid. A pinned three-chapter journey changes camera distance, rotation, and separation of the forms with native scroll. Rotate/reset controls support keyboard and touch. The model is an interpretation of the brand reference, pending original vector/CAD assets for an exact approved model. The extracted page-16 image remains the non-WebGL fallback. The header uses a typographic name pending an original approved vector lockup. The palette follows the PDF's printed HEX values provisionally: #15EEB1, #303333, #111111, #FFFFFF. The reference has inconsistent RGB entries and a secondary-typeface discrepancy, so only Inter is used in this prototype.

Service detail copy is proposed for review. The privacy notice describes only the prototype; a production policy must reflect actual services.

Next production steps: approve design and copy, supply final logo/contact details and project evidence, implement editable WordPress templates, connect protected SMTP form processing, validate hosting and backups, and then connect GoDaddy website DNS without changing email records.

## Full-page 3D extension

The dedicated Case Studies section sits between Services and Our Approach, with a menu link. It uses a CSS 3D project archive (layered covers, spines, page blocks and pointer perspective), category filters, previous/next and keyboard navigation, and a native detail dialog. Three clearly labelled design previews stand in for future real projects. Add records in `design/case-studies-data.js`; see `design/CASE-STUDIES.md` for field definitions and the future WordPress mapping. This restores the case-study purpose without restoring the removed abstract “The Possibilities” section.

The hero and three-chapter scroll journey retain their real Three.js glass scene. The remaining sections use content-bearing CSS 3D instead of abstract WebGL portals. Unused portal models have been removed, and WebGL rendering stops below the journey and resumes when the visitor scrolls back.

Services no longer use an abstract model selector. Six editorial cards contain recognizable CSS-perspective interface studies: organic results, AI answers with source chips, ad creative, an email sequence, art-direction boards, and a storefront. Pointer movement tilts each composition; reduced-motion and the global pause control disable movement. Creative palette controls are keyboard/touch operable. All six service links preselect their matching enquiry option. Illustrations are labelled as previews, not actual results or working external services.

“How we work” now uses four accessible, keyboard-operable stage tabs with CSS 3D work artifacts: discovery brief, project roadmap, launch checklist and review notes. Every stage explains the client's role, DevVolve's role and the output. The abstract WebGL blocks have been removed. Content remains available without JavaScript, and the global pause/reduced-motion settings suppress movement. Styles and interaction logic are in `design/workflow.css` and `design/workflow.js`.

The closing sections are rebuilt in `design/closing-sections.css` and `design/closing-sections.js`: selectable 3D principle boards, an accessible native FAQ sheet stack, a layered contact brief with a dimensional envelope, and a large dimensional typography footer with section navigation. The envelope mirrors the selected service count without displaying personal data. The local-only form and privacy notice remain explicit. No hosting or production submission service has been added.
