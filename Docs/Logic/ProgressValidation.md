# Logic: Progress Validation (LOGIC-01)

## 1. Definitions
- **Validation**: The process of confirming a user has legitimately completed a requirement.
- **Internal Validity**: Logic must run locally without server confirmation.

## 2. Rules
1.  **One-Way Transitions**:
    - `Incomplete` -> `Completed` : ALLOWED (Triggered by user).
    - `Completed` -> `Incomplete` : FORBIDDEN (Logic must prevent this).
2.  **Timestamping**:
    - When `Completed` is triggered, capture `Date.now()`.
    - This timestamp is saved to DB and NEVER overwritten.
3.  **Idempotency**:
    - Clicking "Complete" on an already completed task returns success but changes nothing in DB.

## 3. Algorithm
```javascript
function markAsComplete(problemId) {
  // 1. Check DB for existing record
  const existing = db.find('user_cp_progress', { problemId });
  if (existing) return; // Already done

  // 2. Insert Record
  const entry = {
    id: uuid(),
    user_id: 'current_user',
    problem_id: problemId,
    completed_date: new Date().toISOString(),
    xp_awarded: 0 // Will be calculated by XP system trigger
  };
  
  db.insert('user_cp_progress', entry);
  
  // 3. Trigger XP Check
  calculateXP(entry.user_id);
}
```

## 4. Acceptance Criteria
- [ ] Re-clicking "Complete" does not create duplicate DB entries.
- [ ] Refreshing the page retains the "Completed" status.
