# Legal: Data Handling & Integrity (LEGAL-01)

## 1. Definitions
- **User Progress**: The state of a user's completed problems and awarded XP.
- **Immutable Record**: A database record that, once created, must not be modified in its core attributes (e.g., `completed_date`).
- **Local Persistence**: Data storage that resides entirely on the client's machine (Browser storage / SQLite file) with zero reliance on cloud synchronization.

## 2. Rules
1.  **No External Dependencies**: The module MUST NOT make any HTTP requests to external servers, APIs, or CDNs (except for loading initial static assets if unavoidable, but `cp.json` and logic must be local).
2.  **Immutability of Completion**: Once a problem ID is logged as "Completed" in `user_cp_progress`, it cannot be unchecked, deleted, or modified.
3.  **Single Source of Truth**: The SQLite database (or its browser-based equivalent) is the authoritative state for user progress.
4.  **Seed Integrity**: `cp.json` is Read-Only. The application must never attempt to write to or modify the seed file.

## 3. Constraints
- **Database**: SQLite (via `sql.js` or `better-sqlite3`).
- **Storage Limit**: Must operate efficiently within standard browser storage quotas (if web-based).
- **Privacy**: No user data is to be collected or transmitted.

## 4. Acceptance Criteria
- [ ] Attempting to fetch data from an external URL throws a critical error or is blocked.
- [ ] User progress persists across page reloads (F5).
- [ ] "Mark as Incomplete" functionality does NOT exist for completed items.
