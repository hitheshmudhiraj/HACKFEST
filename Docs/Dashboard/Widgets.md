# Dashboard: Summary Widgets (DASH-01)

## 1. Definitions
- **Widget**: Small, self-contained UI card displaying a key metric.
- **Dashboard**: The overview area (top of /competitive route).

## 2. Widget List

### A. Competitive Summary Card
- **Data**: 
  - Total Solved (N / 50)
  - Completion Percentage ((N/50)*100)%
  - Total XP Earned
- **Visuals**: 
  - Large Number typography.
  - Circular Progress bar (mini).

### B. Consistency Card
- **Data**:
  - Problems Solved This Week (Count).
  - "Active Days" (Count of unique days with >=1 completion in last 7 days).
- **Motivational Text**:
  - 0 days: "Start your streak today!"
  - 1-3 days: "Great momentum!"
  - 4+ days: "Unstoppable!"

## 3. Data Source
- **Primary**: SQLite `user_cp_progress` table.
- **Aggregations**: Calculated on-the-fly or cached in React State.

## 4. Acceptance Criteria
- [ ] Summary Card updates instantly after a problem completion.
- [ ] Consistency Card accurately reflects DB timestamps.
- [ ] Layout is responsive (Stack on mobile, Row on Desktop).
