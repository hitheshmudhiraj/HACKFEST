# UI: Problem Explorer (UI-01)

## 1. Definitions
- **Problem Card**: A UI component displaying summary info for a single CP problem.
- **Explorer List**: The scrollable container holding all Problem Cards.
- **Problem Modal**: A detailed view overlay when a card is clicked.

## 2. Rules
1.  **Layout**: Grid (Desktop) / List (Mobile).
2.  **Filtering**:
    - Filter by Status: All / Completed / Incomplete.
3.  **Visual Indicators**:
    - ✅ Checkmark for completed.
    - ⬜ Empty box (or subtle border) for incomplete.
4.  **Interaction**:
    - Click on card body -> Opens Description Modal.
    - Click on Checkbox -> Triggers Completion Logic (Warning: Irreversible).

## 3. Constraints
- **Theme**: Must strictly adhere to `Docs/UI/DarkTheme.md`.
- **Performance**: Render 50 items instantly. No pagination needed for 50 items, but virtual scrolling if scaling > 100.
- **Data Source**: `cp.json`.

## 4. Acceptance Criteria
- [ ] Displays all 50 problems from `cp.json`.
- [ ] Completed problems show green checkmark.
- [ ] Clicking a problem opens modal with `description`.
- [ ] "Mark as Completed" button in modal or on card updates DB and UI immediately.
- [ ] No visual stutter during state updates.
