# Analytics: Charts & Visualization (VIS-01)

## 1. Definitions
- **Charts**: Visual representations of user progress using Recharts.

## 2. Chart Types

### A. Completion Pie Chart
- **Type**: `PieChart` (Donut style).
- **Data**:
  - Segment 1: Solved (Green/Accent).
  - Segment 2: Remaining (Grey/Dark).
- **Center Label**: "X / 50".

### B. Weekly Activity Bar Chart
- **Type**: `BarChart`.
- **X-Axis**: Last 7 Days (e.g., "Mon", "Tue").
- **Y-Axis**: Problems Solved Count.
- **Logic**: Query DB for `completed_date` within range [Today-6, Today]. Group by day.

### C. Growth Timeline
- **Type**: `AreaChart` or `LineChart`.
- **X-Axis**: Time (Weeks or Days).
- **Y-Axis**: Cumulative Solved.
- **Curve**: `monotone` for smoothness.

## 3. Styling Rules
- **Colors**: Must match `Docs/UI/DarkTheme.md`.
- **Grid**: Minimal or hidden (`strokeDasharray="3 3"`, low opacity).
- **Tooltip**: Custom Dark Tooltip (no default white background).

## 4. Acceptance Criteria
- [ ] Charts render without crashing on empty data.
- [ ] "Weekly" chart updates immediately when a problem is solved today.
- [ ] Tooltips are readable and styled dark.
