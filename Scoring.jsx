// src/components/Scoring.jsx
import { useState } from "react";
import { COURSES, LEVEL_LABELS, LEVEL_RANGES, LEVEL_SCORES, computeCLOMarks, computeTotal, cloStatus } from "../data/courses";

const LEVEL_COLORS = ["#e24b4a", "#ef9f27", "#639922", "#1d9e75", "#0f6e56"];
const LEVEL_BG    = ["#fcebeb", "#faeeda", "#eaf3de", "#e1f5ee", "#d0ede4"];

export default function Scoring({ store }) {
  const {
    courseId, course, activeStudent, activeStudentId,
    activeSessionId, setActiveSessionId,
    activeToolId, setActiveToolId,
    addSession, updateSession, deleteSession, setScore,
    setView, updateStudent,
  } = store;

  const [editingName, setEditingName] = useState(false);
  const [nameVal, setNameVal] = useState(activeStudent?.name || "");
  const [sidVal, setSidVal] = useState(activeStudent?.studentId || "");

  if (!activeStudent) return <div className="view-content"><p>No student selected.</p></div>;

  const sessions = activeStudent.sessions;
  const activeSession = sessions.find((s) => s.id === activeSessionId) || sessions[0];
  const activeTool = course.tools.find((t) => t.id === activeToolId) || course.tools[0];

  const cloMarks = computeCLOMarks(courseId, activeSession.scores);
  const { earned, max } = computeTotal(courseId, activeSession.scores);
  const cloNums = Object.keys(course.clos);

  function handleAddSession() {
    addSession(activeStudentId);
    const updated = store.students.find((s) => s.id === activeStudentId);
    const newSess = updated?.sessions[updated.sessions.length - 1];
    if (newSess) setActiveSessionId(newSess.id);
  }

  function saveNameEdit() {
    updateStudent(activeStudentId, { name: nameVal, studentId: sidVal });
    setEditingName(false);
  }

  function handleScoreClick(critIdx, level) {
    setScore(activeStudentId, activeSession.id, activeTool.id, critIdx, level);
  }

  const scoredCount = Object.values(activeSession.scores).reduce((a, toolScores) =>
    a + Object.values(toolScores).filter((v) => v !== null).length, 0);
  const totalCriteria = course.tools.reduce((a, t) => a + t.criteria.length, 0);

  return (
    <div className="view-content">

      {/* Student header */}
      <div className="student-header-card">
        {editingName ? (
          <div className="edit-name-form">
            <input className="input input-inline" value={nameVal} onChange={(e) => setNameVal(e.target.value)} placeholder="Student name" />
            <input className="input input-inline input-sm" value={sidVal} onChange={(e) => setSidVal(e.target.value)} placeholder="Student ID" />
            <button className="btn btn-primary btn-sm" onClick={saveNameEdit}>Save</button>
            <button className="btn btn-ghost btn-sm" onClick={() => setEditingName(false)}>Cancel</button>
          </div>
        ) : (
          <div className="student-header-info">
            <div className="student-avatar student-avatar-lg">{activeStudent.name.charAt(0).toUpperCase()}</div>
            <div>
              <div className="student-name-lg">{activeStudent.name || "Unnamed student"}</div>
              <div className="student-meta">{activeStudent.studentId && <span>ID: {activeStudent.studentId}</span>} <span>{course.code} — {course.name}</span></div>
            </div>
            <button className="btn btn-ghost btn-sm edit-btn" onClick={() => { setNameVal(activeStudent.name); setSidVal(activeStudent.studentId); setEditingName(true); }}>Edit</button>
          </div>
        )}
      </div>

      <div className="scoring-layout">
        {/* Left: session list */}
        <div className="session-sidebar">
          <div className="sidebar-header">
            <span className="sidebar-title">Sessions</span>
            <button className="btn btn-sm btn-primary" onClick={handleAddSession}>+ Add</button>
          </div>
          <div className="session-list">
            {sessions.map((sess, i) => {
              const { earned: se, max: sm } = computeTotal(courseId, sess.scores);
              const pct = sm > 0 ? Math.round((se / sm) * 100) : 0;
              const isActive = sess.id === activeSession.id;
              return (
                <div
                  key={sess.id}
                  className={`session-item ${isActive ? "active" : ""}`}
                  onClick={() => setActiveSessionId(sess.id)}
                >
                  <div className="session-item-top">
                    <span className="session-num">Session {sess.sessionNo}</span>
                    {sessions.length > 1 && (
                      <button
                        className="delete-session-btn"
                        onClick={(e) => { e.stopPropagation(); deleteSession(activeStudentId, sess.id); if (isActive) setActiveSessionId(sessions[0]?.id); }}
                        title="Delete session"
                      >×</button>
                    )}
                  </div>
                  <div className="session-date">{sess.date}</div>
                  {sm > 0 && (
                    <div className="session-progress">
                      <div className="progress-bar-bg">
                        <div className="progress-bar-fill" style={{ width: `${pct}%`, background: pct >= 75 ? "#1d9e75" : pct >= 50 ? "#ef9f27" : "#e24b4a" }} />
                      </div>
                      <span className="progress-label">{se.toFixed(0)}/{sm.toFixed(0)}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Main: rubric scoring */}
        <div className="scoring-main">
          {/* Session meta */}
          <div className="session-meta-row">
            <div className="field">
              <label className="field-label">Session date</label>
              <input
                type="date"
                className="input input-sm"
                value={activeSession.date}
                onChange={(e) => updateSession(activeStudentId, activeSession.id, { date: e.target.value })}
              />
            </div>
            <div className="field" style={{ flex: 2 }}>
              <label className="field-label">Topic / article presented</label>
              <input
                className="input input-sm"
                value={activeSession.topic}
                placeholder="e.g. Digital impressions in fixed prosthodontics — Mühlemann et al. 2022"
                onChange={(e) => updateSession(activeStudentId, activeSession.id, { topic: e.target.value })}
              />
            </div>
          </div>

          {/* Tool tabs */}
          <div className="tool-tabs">
            {course.tools.map((t) => {
              const toolScores = activeSession.scores[t.id] || {};
              const scored = Object.values(toolScores).filter((v) => v !== null).length;
              return (
                <button
                  key={t.id}
                  className={`tool-tab ${activeTool.id === t.id ? "active" : ""}`}
                  onClick={() => setActiveToolId(t.id)}
                >
                  <span>{t.label}</span>
                  <span className={`tab-badge ${scored === t.criteria.length ? "complete" : scored > 0 ? "partial" : ""}`}>
                    {scored}/{t.criteria.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Criteria */}
          <div className="criteria-area">
            <div className="tool-info-bar">
              <span className="tool-full-label">{activeTool.fullLabel}</span>
              <span className="tool-weight-badge">{activeTool.totalMark} marks total</span>
            </div>

            {activeTool.criteria.map((crit, ci) => {
              const sel = activeSession.scores[activeTool.id]?.[ci] ?? null;
              const critEarned = sel !== null ? (LEVEL_SCORES[sel] * activeTool.totalMark * crit.weight / 100) : null;

              return (
                <div key={ci} className={`criterion-card ${sel !== null ? "scored" : ""}`}>
                  <div className="criterion-head">
                    <div className="criterion-name">{crit.name}</div>
                    <div className="criterion-meta">
                      <span className="crit-weight">Weight: {crit.weight}%</span>
                      <span className="crit-clos">CLOs: {crit.clos.join(", ")}</span>
                    </div>
                  </div>
                  <div className="level-buttons">
                    {LEVEL_LABELS.map((lbl, li) => (
                      <button
                        key={li}
                        className={`level-btn ${sel === li ? "selected" : ""}`}
                        style={sel === li ? { background: LEVEL_BG[li], borderColor: LEVEL_COLORS[li], color: LEVEL_COLORS[li] } : {}}
                        onClick={() => handleScoreClick(ci, li)}
                        title={LEVEL_RANGES[li]}
                      >
                        <span className="level-name">{lbl}</span>
                        <span className="level-range">{LEVEL_RANGES[li]}</span>
                      </button>
                    ))}
                  </div>
                  {critEarned !== null && (
                    <div className="crit-earned">
                      Points earned: <strong>{critEarned.toFixed(1)}</strong> / {(activeTool.totalMark * crit.weight / 100).toFixed(1)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Session notes */}
          <div className="notes-area">
            <label className="field-label">Faculty notes / feedback for this session</label>
            <textarea
              className="textarea"
              rows={3}
              value={activeSession.notes}
              placeholder="Strengths, areas for improvement, specific feedback..."
              onChange={(e) => updateSession(activeStudentId, activeSession.id, { notes: e.target.value })}
            />
          </div>
        </div>

        {/* Right: CLO results */}
        <div className="clo-sidebar">
          <div className="sidebar-header">
            <span className="sidebar-title">This session — CLO results</span>
          </div>
          <div className="session-score-banner">
            <div className="score-total">{earned.toFixed(1)}<span className="score-max">/{max.toFixed(1)}</span></div>
            <div className="score-pct">{max > 0 ? Math.round(earned / max * 100) : 0}% of marks available</div>
            <div className="score-progress">
              <div className="progress-bar-bg">
                <div className="progress-bar-fill wide" style={{
                  width: `${max > 0 ? Math.min(100, earned / max * 100) : 0}%`,
                  background: max > 0 && earned / max >= 0.75 ? "#1d9e75" : "#ef9f27"
                }} />
              </div>
            </div>
          </div>

          {cloNums.map((n) => {
            const { earned: ce, max: cm } = cloMarks[n];
            const status = cloStatus(ce, cm);
            const pct = cm > 0 ? ce / cm : 0;
            const statusColors = {
              achieved: { bar: "#1d9e75", bg: "#e1f5ee", text: "#04342c", label: "Achieved ✓" },
              partial:  { bar: "#ef9f27", bg: "#faeeda", text: "#412402", label: "Partial" },
              "not-achieved": { bar: "#e24b4a", bg: "#fcebeb", text: "#501313", label: "Not achieved" },
              unscored: { bar: "#aaa", bg: "#f4f4f4", text: "#555", label: "Unscored" },
            };
            const sc = statusColors[status];
            return (
              <div key={n} className="clo-result-card" style={{ borderColor: sc.bar + "44" }}>
                <div className="clo-result-top">
                  <span className="clo-result-num">CLO {n}</span>
                  <span className="clo-result-plos">{course.clos[n].plos}</span>
                  <span className="clo-status-badge" style={{ background: sc.bg, color: sc.text }}>{sc.label}</span>
                </div>
                <div className="clo-result-marks">{ce.toFixed(1)} <span>/ {cm.toFixed(1)} marks</span></div>
                <div className="progress-bar-bg">
                  <div className="progress-bar-fill" style={{ width: `${Math.min(100, pct * 100)}%`, background: sc.bar }} />
                </div>
                <div className="clo-desc">{course.clos[n].desc.slice(0, 70)}…</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
