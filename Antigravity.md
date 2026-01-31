# Antigravity.md - Master Plan & Source of Truth

**Project:** Competitive Programming Validation & Analytics Module
**Role:** Antigravity (Senior Architect / Product Designer)
**Status:** DRAFTING
**Last Updated:** 2026-01-31

---

## 1. Core Directive
This document is the **Single Source of Truth**. All code implementation, logic flow, and UI design must strictly adhere to the definitions, rules, and constraints laid out here and in the referenced documentation files.
**NO CODE IS WRITTEN WITHOUT A DOC REFERENCE.**

---

## 2. Technology Stack (Fixed)
- **Database:** SQLite (Local, file-based via `sql.js` or `better-sqlite3` depending on environment, targeting browser-compatible persistence if needed, or Electron-based local DB. *Assumption: Web environment using localStorage/IndexedDB or WASM SQLite if strictly client-side React, or Node-based SQLite if Electron/Server availability. Given "No External APIs", local persistence is key.* **Decision: Use client-side persistence simulation or WASM SQLite (sql.js) if purely browser-based to satisfy "SQLite" requirement without backend, OR standard SQLite if Node environment available.** *Clarification: User specified "SQLite (local, file-based)". usage of `sql.js` allows this in pure React.*)
- **Frontend:** React (Context API for state)
- **Charts:** Recharts
- **Styling:** CSS Modules / Styled Components (Dark Theme)
- **Data:** Static `cp.json` (Immutable Seed)

---

## 3. Module Architecture

### 3.1 Directory Structure
```
/competitive
  /assets          # Static assets (icons, etc.)
  /components      # Reusable UI components
    /CompetitiveCard
    /ProgressCards
    /StatsCharts
    /WeeklyGraph
  /containers      # Smart components / Page sections
  /context         # React Context (State Management)
  /db              # SQLite Database Interface
  /hooks           # Custom hooks (useProgress, etc.)
  /utils           # Helper functions (XP calc, Date formatting)
  index.js         # Entry point
```

### 3.2 Database Schema
Reference: `Docs/Database/Schema.md`
- **Table: `user_cp_progress`**
  - `id` (Primary Key)
  - `user_id` (Foreign Key - mocked/static if no auth)
  - `problem_id` (String, matches cp.json)
  - `completed_date` (ISO Timestamp, Immutable)
  - `xp_awarded` (Integer)

---

## 4. Feature Breakdown & Governance

### Phase 1: Foundation & Data
- **Objective:** Initialize DB and Seed Data.
- **Reference:** `Docs/Data/ProblemSeed.md`, `Docs/Legal/DataHandling.md`
- **Acceptance:** `cp.json` loads into state/memory; SQLite DB initialized.

### Phase 2: Problem Explorer (Feature 1)
- **Objective:** List view with status.
- **Reference:** `Docs/UI/ProblemExplorer.md`
- **Acceptance:** Scrollable list, completion toggle, persistence.

### Phase 3: Validation & XP (Feature 2 & 3)
- **Objective:** Logic for completing problems and awarding XP.
- **Reference:** `Docs/Logic/ProgressValidation.md`, `Docs/Gamification/XPSystem.md`
- **Rules:** 1 Problem = Once Completed. 3 Problems = +1 XP.

### Phase 4: Analytics (Feature 4 & 5)
- **Objective:** Visual feedback loop.
- **Reference:** `Docs/Analytics/Charts.md`, `Docs/Dashboard/Widgets.md`
- **Charts:** Pie (Solved/Total), Bar (Weekly Activity), Line (Growth).

### Phase 5: Polish (Feature 6)
- **Objective:** SaaS-quality feel.
- **Reference:** `Docs/UX/States.md`
- **Items:** Loading skeletons, empty states, micro-interactions.

---

## 5. Documentation Index
| Doc ID | File Path | Purpose |
| :--- | :--- | :--- |
| **LEGAL-01** | `Docs/Legal/DataHandling.md` | Data integrity, persistence rules, no-external-api clause. |
| **DB-01** | `Docs/Database/Schema.md` | Database schema definitions and relationships. |
| **UI-01** | `Docs/UI/ProblemExplorer.md` | Specs for problem list, search, and details modal. |
| **UI-02** | `Docs/UI/DarkTheme.md` | Color palette, typography, and theme constraints. |
| **LOGIC-01** | `Docs/Logic/ProgressValidation.md` | Rules for validating problem completion. |
| **GAME-01** | `Docs/Gamification/XPSystem.md` | XP calculation, leveling (if any), and feedback. |
| **VIS-01** | `Docs/Analytics/Charts.md` | Recharts configurations and data mapping. |
| **DASH-01** | `Docs/Dashboard/Widgets.md` | Summary cards and motivational widgets. |
| **UX-01** | `Docs/UX/States.md` | Loading, Error, and Empty state definitions. |

---

## 6. Constraints & Rules (The Law)
1.  **Immutability:** Once a problem is marked complete in DB, the `completed_date` cannot change.
2.  **Offline First:** No dependency on external APIs. All data must come from local SQLite + `cp.json`.
3.  **Strict Typing:** (If TS) or Strict Prop validation.
4.  **No Global Pollution:** CSS must be scoped. No modifications to global `App.js` or `index.html`.

---

**Signed:** Antigravity Module
