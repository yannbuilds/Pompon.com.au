# Design System: The Digital Manuscript

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Curated Silence."** 

Unlike traditional blogs that compete for attention with sidebars, banners, and borders, this system treats the digital screen as a singular sheet of heavy-stock paper. It is an editorial-first framework where the absence of elements is as functional as the elements themselves. By utilizing a "Digital Manuscript" aesthetic, we move away from "web components" and toward "literary artifacts." 

The system breaks the "template" look through **extreme intentionality**: single-column layouts that ignore horizontal density in favor of vertical rhythm, and a total prohibition of structural lines (borders) to allow the content to breathe in an infinite, warm space.

---

## 2. Colors & Tonal Depth

The palette is rooted in a warm, haptic neutrality that mimics aged parchment and iron-gall ink.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders for sectioning or containment. 
Boundaries must be defined solely through background color shifts or whitespace. To separate a header from a body, do not draw a line; instead, transition from `surface` to `surface-container-low`, or simply rely on the 80px+ vertical padding of our spacing scale.

### Surface Hierarchy & Nesting
Instead of a flat grid, treat the UI as stacked sheets of fine paper. 
- **Base Layer:** `surface` (#FAF9F6) for the primary reading experience.
- **Elevation via Tone:** Use `surface-container-low` (#F4F4F0) for secondary metadata or pull-quotes. 
- **The Inset Look:** To highlight a code snippet or a footnote, use `surface-container` (#EDEEEA) with no rounded corners. The change in hex code provides the "cut-out" effect without the need for a stroke.

### Signature Textures
While the system is minimalist, it is not "cold." 
- **Soft Gradients:** For subtle transitions in hero sections, use a linear gradient from `surface` to `surface-container-lowest` to create a "bleaching" effect toward the top of the viewport.
- **Textural Contrast:** Use `primary` (#5F5E5E) for body text and `secondary` (#5C6060) for metadata to create a hierarchy of "ink depth."

---

## 3. Typography: The Editorial Voice

Typography is the sole architect of this system. We utilize **Newsreader** for its variable optical sizes, which mimic traditional transition serifs.

- **Display & Headlines (Newsreader):** Used for titles and high-impact statements. The scale is aggressive (up to 3.5rem) to create a visual anchor in a borderless world.
- **Body (Newsreader):** Optimized for long-form reading. Set with a generous line-height (1.6 – 1.8) to ensure the "Manuscript" feel.
- **Labels (Inter):** A subtle nod to modern archival systems. Use `label-md` and `label-sm` in all-caps with 0.05em tracking for non-narrative elements (dates, tags, categories).

| Role | Font | Size | Weight | Tracking |
| :--- | :--- | :--- | :--- | :--- |
| **Display-LG** | Newsreader | 3.5rem | 400 | -0.02em |
| **Headline-MD** | Newsreader | 1.75rem | 500 | -0.01em |
| **Body-LG** | Newsreader | 1rem | 400 | 0 |
| **Label-MD** | Inter | 0.75rem | 600 | 0.05em |

---

## 4. Elevation & Depth: Tonal Layering

Traditional "Material" shadows are too aggressive for a manuscript. We achieve depth through **Environmental Presence.**

- **The Layering Principle:** Depth is achieved by stacking. A "card" is simply a block of `surface-container-lowest` (#FFFFFF) sitting on a `surface` (#FAF9F6) background. 
- **Ambient Shadows:** Only for floating navigation or modals. Shadows must be `on-surface` color at 4% opacity, with a blur radius of 40px and 0px offset. It should look like a soft glow of light, not a shadow.
- **The "Ghost Border" Fallback:** If a form input requires a boundary for accessibility, use the `outline-variant` token at **15% opacity**. It should be barely perceptible, appearing only as a "suggestion" of an edge.
- **Glassmorphism:** For a floating "Back to Top" or "Navigation" bar, use `surface` with a 70% opacity and a `backdrop-filter: blur(12px)`. This integrates the UI into the content rather than severing it.

---

## 5. Components

### Buttons
- **Primary:** No borders. A solid fill of `primary` (#5F5E5E) with `on-primary` text. Square corners (`0px`).
- **Secondary:** A subtle fill of `secondary-container` (#E1E3E3). 
- **Tertiary (The "Ghost"):** Text only, using `label-md` styling with a subtle underline that appears only on hover.

### Input Fields
- **Styling:** Forbid 4-sided boxes. Use a bottom-only "ink-line" using `outline-variant` or a subtle background fill of `surface-container-low`. 
- **Focus State:** Transition the background to `surface-container-high`. No heavy blue outlines.

### Cards & Lists
- **The Rule of No Dividers:** Never use `<hr>` or border-bottom. Separate list items with `24px` or `32px` of vertical whitespace. 
- **Content Grouping:** Use a slight indentation (e.g., 2rem padding-left) to denote a sub-list or a threaded comment, creating hierarchy through "The Tab Key" logic rather than lines.

### The "Progress Ribbon"
A unique component for this system: A thin 2px bar at the very top of the viewport using `tertiary` (#486272) that tracks reading progress, serving as the only persistent "interface" element in the long-form reading view.

---

## 6. Do’s and Don'ts

### Do
- **Embrace Asymmetry:** Place the main column slightly off-center or use wide margins to emphasize the "Personal Brand" feel.
- **Use "Real" Whitespace:** If you think a section needs more space, double it. The manuscript survives on oxygen.
- **Focus on Micro-interactions:** Use very slow, soft fades (300ms+) for hover states. Avoid "snappy" animations that break the calm.

### Don't
- **Don't use Rounded Corners:** The `0px` radius is non-negotiable. Sharp edges convey the precision of a printed page.
- **Don't use Pure Black:** Use `on-background` (#2F3430) for text. Pure #000000 is too harsh for the warm `#FAF9F6` paper.
- **Don't use Icons for Navigation:** Use words. This is a text-based brand. Use "Menu" instead of a hamburger icon; use "Next" instead of an arrow.