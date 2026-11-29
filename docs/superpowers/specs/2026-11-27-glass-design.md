# Subtle portfolio glass

Approved direction: preserve the existing typography, warm palette, orange accents, content and layout; refine navigation, hero metadata, project edges and project actions with subtle glass.

## Approaches
Selected: small translucent surfaces with fine highlights and soft depth. Alternative: full glass project panels; rejected because it would compete with the existing work imagery and make this a broader redesign.

## Implementation choices
Use native CSS layered backgrounds and backdrop blur, without adding dependencies. Reserve backdrop blur for compact navigation, badges and actions. Use theme tokens for readable light/dark surfaces, opaque fallbacks, visible focus and reduced transparency support. Preserve existing motion, with no new continuous effects.

## Verification
Check desktop, tablet and mobile, light/dark themes, navigation and project links, overflow and fallbacks. Run TypeScript and a production build.

## User-directed refinement
Slim the header to 56px, widen to a maximum of 760px, reduce fill to 12% (24% scrolled), and retain compact text. Add soft warm, blue and rose radial colour fields with independent transform drift. Native CSS chosen over ShaderGradient WebGL for this subtle background. Include pause control, hidden-tab pause, reduced-motion static state and reduced-transparency fallback.

## Interactive dot field
User requested the attached pointer-responsive dot reference across all backgrounds while preserving site colours. Add a fixed decorative canvas behind content using the existing accent, low-opacity idle dots, local radial displacement on mouse/touch and eased return. Preserve scrolling and link interactions through passive global pointer listeners. Cap density and pixel ratio, render only while settling, clean up all resources, pause when hidden or manually paused, and render static dots for reduced motion. Retain existing ambient colours unchanged.

## Reference redesign and automatic work showcase
Implemented reference-inspired split contact heading with email copy and LinkedIn actions, a numbered single-project showcase, and locally reactive monochrome ink on home/work/contact. Existing fonts and palette remain. Autoplay advances every six seconds while visible, pauses on hover/focus/hidden tab or explicit pause, and disables itself for reduced motion. CSS slide entrance preserves keyboard immediacy.

Verification: desktop/tablet/mobile screenshots inspected; stale Turbopack CSS was resolved by restarting preview with webpack. Real Chrome confirmed hydration, automatic advance, project-arrive animation, pause holding and no horizontal overflow.

## Contact icons, intro and moving headline light
User narrowed social icons to LinkedIn and GitHub. Both link to existing profiles, sit left of contact details, and use spring hover/tap movement with reduced-motion support. Added a 3.1-second ABDULHALIM DEV letter entrance with Skip/Escape, focus handling, inert background regions, scroll-lock cleanup, no-script and reduced-motion bypass. Added repeating warm highlight overlays to both hero name lines and both contact heading lines; base glyphs remain solid and readable. Browser confirmed intro dismissal/restored interaction, all four light animations, and reduced-motion suppression. Desktop/mobile screenshots checked; nine scoped tests, TypeScript and diff checks passed.
