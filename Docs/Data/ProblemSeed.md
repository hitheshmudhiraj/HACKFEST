# Data: Problem Seeding Strategy (DATA-01)

## 1. Definitions
- **Seed**: The static `cp.json` file containing 50 problems.
- **Hydration**: The process of combining Seed Data + SQLite Progress Data.

## 2. Protocol
1.  **On Mount**:
    - Load `cp.json` into memory (`problemsStatic`).
    - Open SQLite Connection.
    - Query `SELECT * FROM user_cp_progress`.
2.  **Merge**:
    - Map over `problemsStatic`.
    - Attach `completed: boolean` and `completed_date: string | null` based on DB results.
    - Result: `problemsView` array (State).
3.  **Refresh**:
    - Re-run Query and Merge whenever a "Complete" action succeeds.

## 3. Rules
- **No Modification**: `cp.json` content is never altered.
- **Fail-Safe**: If SQLite fails to load, show problems as uncompleted but disable interaction (with Error Toast).

## 4. Acceptance Criteria
- [ ] Application loads 50 problems even if DB is empty.
- [ ] Merging logic correctly pairs Problem ID to DB Record.
- [ ] Corrupted DB entries (orphaned IDs) are ignored gracefully.
