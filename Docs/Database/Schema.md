# Database: Schema Definition (DB-01)

## 1. Definitions
- **Schema**: The structural definition of the SQLite database.
- **Entity**: A distinct object wrapper (e.g., User, Problem).

## 2. Schema

### Table: `user_cp_progress`
| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | TEXT | PRIMARY KEY | Unique ID (UUIDv4) |
| `user_id` | TEXT | NOT NULL | ID of the user (static 'current_user' if auth missing) |
| `problem_id` | TEXT | NOT NULL | Matches `id` in `cp.json` |
| `completed_date` | TEXT | NOT NULL | ISO 8601 Timestamp (Immutable) |
| `xp_awarded` | INTEGER | DEFAULT 0 | XP value granted |

### Table: `users` (If needed for XP aggregate, else calculated)
| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | TEXT | PRIMARY KEY | User ID |
| `total_xp` | INTEGER | DEFAULT 0 | Cumulative XP |

## 3. Rules
1.  **Foreign Keys**: `problem_id` must validly exist in the `cp.json` seed (logic enforcement, as JSON isn't a SQL table).
2.  **Indexing**: Index on `problem_id` and `user_id` for fast lookups.
3.  **Migration**: Schema is fixed for V1. No complex migrations required.

## 4. Acceptance Criteria
- [ ] Table `user_cp_progress` exists upon module initialization.
- [ ] Duplicate entries for `(user_id, problem_id)` are rejected (Unique Constraint).
- [ ] All dates are stored in UTC ISO format.
