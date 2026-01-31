# Gamification: XP Reward System (GAME-01)

## 1. Definitions
- **XP (Experience Points)**: Unit of progress.
- **Milestone**: Every 3 problems completed.

## 2. Rules
1.  **Base Reward**: 0 XP for individual problems (per the "Every 3 problems -> +1 XP" rule).
2.  **Milestone Reward**:
    - Count total completed problems `N`.
    - If `N % 3 == 0` AND `N > 0`, award +1 XP.,
    - *Correction/Refinement*: The prompt says "Every 3 completed problems -> +1 XP". This implies a cumulative count check or a dedicated counter.
    - *Robust Approach*: XP = `floor(TotalSolved / 3)`.
    - To handle meaningful updates: Store `xp_awarded` on the *3rd* problem of the set? Or just recalculate Total XP dynamically?
    - **Decision**: Store `xp_awarded = 1` on the specific problem that triggered the threshold?
    - **Better Decision**: Calculate Total XP as `floor(count(user_cp_progress) / 3)`. This is deterministic and stateless. 
    - However, to show "Feedback message on XP gain", we need to detect the *change*.
3.  **Feedback**:
    - When `markAsComplete` finishes, check if `(NewTotal % 3) == 0`.
    - If yes, trigger "🎉 +1 XP Gained!" Toast.

## 3. Constraints
- **Max XP**: Theoretical max is `floor(50/3) = 16` XP total for the seed data.

## 4. Acceptance Criteria
- [ ] Solving 1st, 2nd problem -> No XP toast.
- [ ] Solving 3rd problem -> XP Toast appears; XP Counter increments.
- [ ] Solving 4th, 5th -> No XP toast.
- [ ] Solving 6th -> XP Toast appears.
