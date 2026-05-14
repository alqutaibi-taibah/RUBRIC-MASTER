// src/App.jsx
import { useStore } from "./hooks/useStore";
import Roster from "./components/Roster";
import Scoring from "./components/Scoring";
import SemesterSummary from "./components/SemesterSummary";
import "./App.css";

function NavBar({ store }) {
  const { view, setView, activeStudent, course, courseId } = store;

  const navItems = [
    { id: "roster", label: "Students", icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
    )},
    ...(activeStudent ? [
      { id: "scoring", label: "Score session", icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
      )},
      { id: "semester", label: "Semester summary", icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
      )},
    ] : []),
  ];

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <div className="brand-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
        </div>
        <div className="brand-text">
          <span className="brand-name">CLO Tracker</span>
          <span className="brand-sub">{course.code} — Taibah University</span>
        </div>
      </div>

      <div className="navbar-nav">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav-btn ${view === item.id ? "active" : ""}`}
            onClick={() => setView(item.id)}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {activeStudent && (
        <div className="navbar-student">
          <div className="student-chip">
            <div className="chip-avatar">{activeStudent.name.charAt(0).toUpperCase()}</div>
            <span className="chip-name">{activeStudent.name}</span>
          </div>
        </div>
      )}
    </nav>
  );
}

export default function App() {
  const store = useStore();
  const { view } = store;

  return (
    <div className="app-shell">
      <NavBar store={store} />
      <main className="app-main">
        {view === "roster"   && <Roster store={store} />}
        {view === "scoring"  && <Scoring store={store} />}
        {view === "semester" && <SemesterSummary store={store} />}
      </main>
    </div>
  );
}
