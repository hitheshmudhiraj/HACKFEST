# UI: Dark Theme Standard (UI-02)

## 1. Definitions
- **SaaS Dark Mode**: A professional, low-contrast dark theme suitable for long working hours (not just pitch black).
- **Accent Color**: The primary action color (e.g., a specific blue or purple).

## 2. Palette
- **Background**: `#0F172A` (Slate 900) - Main background.
- **Surface**: `#1E293B` (Slate 800) - Cards, Sidebar.
- **Border**: `#334155` (Slate 700) - Dividers.
- **Text Primary**: `#F8FAFC` (Slate 50) - Headings.
- **Text Secondary**: `#94A3B8` (Slate 400) - Body.
- **Accent/Primary**: `#6366F1` (Indigo 500) - Buttons, Links.
- **Success**: `#22C55E` (Green 500) - Completion Checks.
- **Danger**: `#EF4444` (Red 500) - Error states.

## 3. Rules
1.  **Typography**: Sans-serif (Inter/SF Pro). Readable, clean.
2.  **Contrast**: Text must maintain WCAG AA contrast ratio against background.
3.  **Shadows**: Subtle drop shadows for depth on Cards (e.g., `0 4px 6px -1px rgba(0, 0, 0, 0.1)`).

## 4. Acceptance Criteria
- [ ] No pure black (`#000000`) used for backgrounds.
- [ ] All text is legible.
- [ ] Hover states exist for interactive elements (lighten/darken by 10%).
