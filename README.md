# CLO Rubric Tracker — SDS 895 & SDS 896
**Taibah University — College of Dentistry**  
*Master of Prosthetic Dentistry Program*

A web application for faculty to score student performance session-by-session using assessment rubrics, track CLO achievement, and generate end-of-semester summaries aligned with the PAC blueprint grade distribution.

---

## Features

- **Two courses supported**: SDS 895 (Literature Review in Prosthodontics III) and SDS 896 (Literature Review IV)
- **Student roster**: Add students by name and ID; manage the full cohort
- **Session-by-session scoring**: Record rubric scores for each assessment tool (Participation, Oral Presentation, Written Assignment) per session
- **Automatic CLO mark distribution**: Marks are distributed from each rubric criterion to the CLOs it covers, weighted by criterion importance and tool total marks — matching the PAC blueprint exactly
- **CLO achievement tracking**: Visual progress bars; achieved / partially achieved / not yet achieved status per CLO (≥75% threshold)
- **Semester summary**: Average CLO marks across all sessions; session-by-session breakdown table; overall semester grade
- **Export**: Download all data as CSV (for Excel) or JSON (for backup / import)
- **Persistent storage**: All data saved to browser localStorage — no server needed

---

## CLO Distribution Logic

Marks from each assessment tool are distributed proportionally to the CLOs assessed by each rubric criterion:

### SDS 895
| Tool | Total Marks | CLOs Covered | Marks per CLO |
|------|------------|--------------|---------------|
| Participation in Peer Discussions | 60 | 2.1, 2.3, 3.1 | 20 each |
| Final Oral Presentation | 30 | 2.1, 2.2, 2.3, 2.4, 3.1 | 6 each |
| Written Critical Appraisal | 10 | 2.2, 2.4, 3.1 | 3.3 each |

### SDS 896
| Tool | Total Marks | CLOs Covered | Marks per CLO |
|------|------------|--------------|---------------|
| Participation in Peer Discussions | 10 | 2.1, 2.3, 3.1 | 3.3 each |
| Individual Oral Presentation | 80 | 2.1, 2.2, 2.3, 2.4, 3.1 | 16 each |
| Evidence Synthesis Assignment | 10 | 2.2, 2.4, 3.1 | 3.3 each |

---

## Getting Started

### Prerequisites
- Node.js ≥ 16
- npm ≥ 7

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/rubric-clo-tracker.git
cd rubric-clo-tracker
npm install
npm start
```

The app opens at `http://localhost:3000`.

### Build for production

```bash
npm run build
```

The `build/` folder contains a static site ready to deploy on GitHub Pages, Netlify, or any static host.

---

## Deploying to GitHub Pages

1. Install `gh-pages`:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to `package.json`:
   ```json
   "homepage": "https://YOUR_USERNAME.github.io/rubric-clo-tracker",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

---

## File Structure

```
rubric-clo-tracker/
├── public/
│   └── index.html
├── src/
│   ├── data/
│   │   └── courses.js          # Course data, CLOs, rubric criteria, distribution logic
│   ├── hooks/
│   │   └── useStore.js         # All state, localStorage persistence, analytics
│   ├── components/
│   │   ├── Roster.jsx          # Student management view
│   │   ├── Scoring.jsx         # Session rubric scoring view
│   │   └── SemesterSummary.jsx # End-of-semester summary view
│   ├── App.jsx                 # Root component + navigation
│   ├── App.css                 # All styles
│   └── index.js                # React entry point
├── package.json
└── README.md
```

---

## Data & Privacy

All data is stored in the browser's `localStorage` only — nothing is sent to any server. Use the **Export CSV** or **Export JSON** buttons to back up data. Clearing browser storage will delete all records.

---

## Academic Context

- **Institution**: Taibah University — College of Dentistry  
- **Program**: Master of Prosthetic Dentistry  
- **Department**: Substitutive Dental Sciences  
- **Courses**: SDS 895 (Semester 5) and SDS 896 (Semester 6)  
- **Framework**: ETEC / NCAAA Program Assessment Committee (PAC) standards  
- **Achievement threshold**: ≥ 75% of available marks per CLO

---

## License

For academic and institutional use within Taibah University College of Dentistry.
