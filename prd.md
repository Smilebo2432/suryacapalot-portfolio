SURYACAPALOT® Portfolio Website — PRD
Uneven, anti‑clean grid (not perfect columns)
Posters vary size/rotation
Grain + noise texture unified across posters
Clicking a poster → opens fullscreen detail modal
Poster Detail Modal
Fullscreen presentation
Title (Akira Expanded), subtitle/description (Alte Haas Grotesk)
Grain overlay + subtle background blur
Header metadata (year, series, notes)
Interaction
Hover: slight zoom + brighten
Click: smooth zoom to center + modal
Exit: scale down + parallax return

Primary Goal: Display works in dynamic, anti‑institutional gallery format.

5. Footer — Exit Poster + Contact
Layout
Full‑viewport poster image of SURYA
Poster breaks composition — text overlay partially covered
Primary text: CONTACT
Overlay Japanese text (outline): 接触
(font: Akira Expanded outline, large)
Aesthetic
Grain + scanline + glow
Scarlet accent (from Rosewood palette)
Interaction: hover on text → slight glitch/stutter
Footer Info
Social links (Instagram link @suryacapalot)
Email
Optional hidden easter‑egg animation revealing extra work

Primary Goal: Leave viewer with a lasting underground contact point.

User Experience
Personas
1. Art Explorer
Visits for expressive visuals
Wants: immersive motion + layered art reveals
Pain: bland, templated galleries
2. Designer / Peer
Seeks inspiration, visual language
Wants: atmospheric transitions + unique typography
Key User Flows
Landing → Scroll Down → DAYDREAMS Parallax
Parallax → Instagram Video Zoom
Video → Scroll Down → Poster Grid
Poster → Click → Fullscreen Poster Detail
Grid → Scroll → Footer Contact
UI/UX Considerations
Typography
Display: Akira Expanded (primary)
Secondary: Alte Haas Grotesk (cleaner for metadata)
Avoid any default system fonts
Motion
Parallax + zoom coordinated with framer motion + intersection triggers
Slow, intentional eases — no sudden jank
Grain + texture over motion to avoid “smooth and clean"
Texture
Continuous grain overlay
VHS scanline layer
Neural posterization effect on images
Color
Ink Black base (#020319)
Beige (#F0F5DA) midtone highlights
Rosewood (#9E677A) accent, red glows
Technical Architecture
Frontend
React + Vite
Tailwind CSS with custom plugin for grain/scanned textures
Framer Motion for scroll motion & animations
React Intersection Observer for scroll triggers
Media
Videos optimized via CDN
Images posterized via pre‑processing build or WebGL shader
Hosting
Deployed on Vercel or Netlify
Development Roadmap
Phase 1 — Core Foundation
Project setup (React + Vite + Tailwind + Framer Motion)
Landing page with text animation
Grain/texture overlay utility
Phase 2 — Parallax Sections
Implement combined parallax + zoom
DAYDREAMS poster scroll section
Phase 3 — Instagram Video
Fullscreen video with scroll triggers
Posterized visuals & texture
Phase 4 — Poster Grid & Modal
Anti‑clean grid layout
Poster detail modal + interaction
Phase 5 — Footer + Contacts
End poster + aesthetic overlay
Contact links & Easter‑egg reveal
Testing Strategy
Frontend
Unit tests (React + Jest)
Interaction tests (Framer Motion)
Responsiveness tests
Performance
Scroll performance profiling
Lazy image loading
Video load states
Cross‑Browser
Fallbacks for non‑WebGL
mobile/desktop polish