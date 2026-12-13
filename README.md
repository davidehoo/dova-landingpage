# Dova landing page

Static HTML and CSS, deployed by the existing GitHub Pages and Cloudflare Pages workflows. No npm installation or build step is needed.

## Product previews

Four 393 × 852 PNG exports from the supplied Figma main app prototype:
- Journey (15:138)
- Decks (15:193)
- Prayers (15:287)
- Circles (15:247)

These are design previews, not live iOS emulation. The locally vendored simulator-component v1.0.0 (MIT, https://github.com/tuist/simulator-component) uses an iPhone 15 Pro shell. Upstream JavaScript blob: cb19cec71fcd02b2185cb7fed9e1b3ee5551af07. The small Dova patch scales the frame and screen proportionally, fixes overlay stacking and adapts the home indicator to light app screens. The original license is included. Images still render with CSS fallback when JavaScript is disabled.

## Web quality

Google web.dev guidance: https://web.dev/learn/design/ ; https://web.dev/articles/vitals ; https://web.dev/articles/browser-level-image-lazy-loading .
The hero is prioritized; below-the-fold screenshots and mascot use native lazy loading. Explicit image dimensions and reserved device aspect ratios reduce layout shifts. The homepage retains semantic headings, visible keyboard focus, a skip link and reduced-motion handling. Shared styles, legal and support pages and deployment workflows remain unchanged.

## Review and testing

Serve the repository root with `python3 -m http.server 8000`. Open http://localhost:8000 and test at 320px, 390px, 768px and 1440px widths. Check all four phone screenshots, keyboard navigation, all footer and App Store links, and disable JavaScript to check the fallback. Run Chrome DevTools Lighthouse (mobile and desktop) to measure performance, accessibility, best practices and SEO; see https://developer.chrome.com/docs/lighthouse/overview. Targets for real user Core Web Vitals: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1. Lighthouse and live-device tests are required before claiming measured results.
