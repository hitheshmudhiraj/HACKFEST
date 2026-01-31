# UX: States & Polish (UX-01)

## 1. Definitions
- **Loading State**: Visual feedback during async operations (DB reads).
- **Empty State**: UI shown when no data exists (e.g., 0 solved problems).
- **Micro-interactions**: Subtle animations (hover, click, checkmark draw).

## 2. Rules
1.  **Loading**:
    - Use "Skeleton Loaders" (Gray pulsing blocks) matching the shape of content.
    - NEVER use full-screen spinners for small updates.
2.  **Empty States**:
    - If `user_cp_progress` is empty:
      - Charts: Show "No data yet - Solve your first problem!" placeholder.
      - List: Show all problems (default).
3.  **Animations**:
    - CSS Transitions (0.2s ease-out).
    - Checkmark: SVG draw animation when completed.
    - Charts: Recharts `isAnimationActive={true}`.

## 3. Constraints
- **Performance**: No layout thrashing.
- **Consistency**: All skeletons must use the same base color (`#334155`).

## 4. Acceptance Criteria
- [ ] Skeleton screens appear on initial load before DB query returns.
- [ ] Empty chart widgets look professional, not broken.
- [ ] Checkmark animation plays smoothly on completion.
