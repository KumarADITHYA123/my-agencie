## 2024-06-16 - Accessible Horizontal Scroll Snap

**Learning:** Horizontal scroll containers need keyboard focusability (e.g., `tabIndex={0}`) and clear ARIA roles/labels (e.g., `<ol aria-label="list name">` and `<li>` items) to be discoverable and navigable by screen reader and keyboard-only users, as standard CSS `overflow-x-auto` does not guarantee interactive accessibility.
**Action:** When implementing custom scroll areas (like process timelines or carousels), always ensure the container is keyboard focusable, uses semantic list markup, and includes a descriptive `aria-label`.

## 2024-06-16 - Decorative Background Contrast Management

**Learning:** When using highly variable or themed gradient backgrounds for cards, a dedicated pseudo-element or overlay div (e.g., `bg-gradient-to-t from-black/80 to-transparent`) specifically behind text elements is crucial. Relying on the base gradient alone often fails WCAG AA contrast requirements.
**Action:** Consistently apply localized dark/light gradient overlays behind text on image or gradient cards to guarantee contrast, regardless of the underlying theme color.
