# Design System Strategy: New Chinese Tech (新中式科技风)

## 1. Overview & Creative North Star: "The Digital Tea Master"
This design system is built on the concept of **"The Digital Tea Master."** Just as a tea master balances the organic unpredictability of nature with rigorous, time-honored precision, our interface must balance fluid, organic brand elements with high-precision data logistics.

We move beyond the "template" look by embracing **Asymmetrical Zen**. We reject rigid, boxed grids in favor of wide open spaces, overlapping elements, and high-contrast typography. The visual language fuses the "Tea Green" of the earth with the "Tech Blue" of the cloud, creating a professional, editorial experience that feels both ancient and futuristic.

---

## 2. Color & Tonal Depth
Our palette is rooted in the earth but powered by the circuit. We use the following tokenized values to build a signature "New Chinese" atmosphere.

### The Palette
- **Primary (Tea Green):** `#0d631b` | Use for brand authority and success states.
- **Secondary (Tech Blue):** `#005faf` | Use for data-driven features and AI insights.
- **Tertiary (Deep Brown):** `#6d4e45` | Inspired by purple clay (Zisha) pottery; use for accents and grounding elements.
- **Neutrals:** From `surface` (`#fbf9f8`) to `on-surface` (`#1b1c1c`).

### The "No-Line" Rule
**Explicit Instruction:** Prohibit the use of 1px solid borders for sectioning. Boundaries must be defined solely through:
1.  **Background Color Shifts:** A `surface-container-low` section sitting on a `surface` background.
2.  **Tonal Transitions:** Using subtle `surface-variant` areas to group content.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers—like stacked sheets of Xuan paper.
- **Lowest Tier:** `surface` (#fbf9f8) is your canvas.
- **Middle Tier:** `surface-container-low` (#f5f3f3) for secondary content.
- **Highest Tier:** `surface-container-highest` (#e4e2e1) for the most prominent interactive cards.

### The "Glass & Gradient" Rule
To elevate the "Tech" aspect, use **Glassmorphism** for floating data widgets. Apply a 20% opacity to `surface` with a 24px backdrop-blur. 
*Signature Polish:* Use a subtle linear gradient from `primary` (#0d631b) to `primary-container` (#2e7d32) on hero CTAs to add "soul" and depth.

---

## 3. Typography: Editorial Authority
We utilize a dual-font approach: **Manrope** for high-impact display moments and **Inter** (paired with Source Han Sans for Chinese characters) for functional clarity.

| Level | Token | Font | Size | Weight | Character |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display** | `display-lg` | Manrope | 3.5rem | 700 | Dramatic, used for data "hero" numbers. |
| **Headline** | `headline-md` | Manrope | 1.75rem | 600 | Editorial headers for section titles. |
| **Title** | `title-lg` | Inter | 1.375rem | 500 | Card titles and navigation. |
| **Body** | `body-md` | Inter | 0.875rem | 400 | Standard readability. |
| **Label** | `label-sm` | Inter | 0.6875rem | 500 | Metadata and tech sensor labels. |

---

## 4. Elevation & Depth: Tonal Layering
Traditional dropshadows are too "standard." We use **Tonal Layering** to create hierarchy.

- **The Layering Principle:** Depth is achieved by "stacking." Place a `surface-container-lowest` card (Pure White) on a `surface-container-low` section to create a soft, natural lift.
- **Ambient Shadows:** For floating AI modules, use extra-diffused shadows. 
    *   *Shadow Specs:* `0px 12px 32px rgba(27, 28, 28, 0.06)`. Note the low opacity; it mimics natural, ambient light.
- **The "Ghost Border":** If a border is essential for accessibility, use `outline-variant` (#bfcaba) at **20% opacity**. Never use 100% opaque borders.

---

## 5. Components

### High-Tech Data Cards
*   **Design:** No borders. Use `surface-container-highest` backgrounds.
*   **Aesthetic:** Incorporate a subtle "Tech Flow" background—a 5% opacity SVG pattern of a circuit board evolving into a tea leaf vein.
*   **Layout:** Use asymmetrical padding (e.g., more space on the left than the right) to create an editorial feel.

### Elegant Form Fields
*   **Design:** Bottom-line only or "Filled" style using `surface-container-low`.
*   **Focus State:** Instead of a heavy border, the label should transform into `primary` (#0d631b) with a subtle glow (2px blur).

### Smooth Interactive Buttons
*   **Primary:** A gradient-fill using `primary` to `primary-container`. Corner radius set to `md` (0.375rem) for a modern, balanced look.
*   **Secondary:** Ghost style with the "Ghost Border" (20% opacity).

### Chips & Tags
*   **Design:** Use `tertiary-fixed` (#ffdbd0) for logistics status and `secondary-fixed` (#d4e3ff) for AI-driven insights. Roundedness should be `full`.

### Navigation & Lists
*   **Forbid Dividers:** Use vertical white space (32px or 48px) to separate list items. 
*   **Interaction:** On hover, list items should shift to `surface-container-lowest` with a 4px left-accent bar in `primary`.

---

## 6. Do's and Don'ts

### Do
*   **Do** use asymmetrical layouts. Let a graph bleed off the right edge of a card.
*   **Do** use "Breathing Room." If you think there is enough whitespace, add 16px more.
*   **Do** blend natural textures. Overlay a very faint (2% opacity) "Tea Paper" texture over the `surface` background.

### Don't
*   **Don't** use 1px solid black or dark grey borders. It destroys the "New Chinese" softness.
*   **Don't** use "Alert Red" for everything. Use `tertiary` (#6d4e45) for sophisticated warnings and `error` (#ba1a1a) only for critical system failures.
*   **Don't** use standard "Box" shadows. Always tint your shadows with the `on-surface` color to keep them organic.