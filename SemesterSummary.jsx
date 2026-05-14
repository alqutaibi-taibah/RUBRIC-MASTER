// src/components/SemesterSummary.jsx
import { COURSES, cloStatus } from "../data/courses";

export default function SemesterSummary({ store }) {
  const { courseId, course, activeStudent, getSemesterSummary, setView, setActiveSessionId, setActiveToolId, setActiveStudentId } = store;

  if (!activeStudent) return <div className="view-content"><p>No student selected.</p></div>;

  const summary = getSemesterSummary(activeStudent.id);
  if (!summary) return <div className="view-content"><p>No data.</p></div>;

  const { avgCLO, sessionTotals, avgEarned, avgMax, achievedCLOs, sessionCount } = summary;
  const cloNums = Object.keys(course.clos);

  const overallPct = avgMax > 0 ? (avgEarned / avgMax * 100) : 0;

  const statusColors = {
    achieved: { bar: "#1d9e75", bg: "#e1f5ee", text: "#04342c", label: "Achieved" },
    partial:  { bar: "#ef9f27", bg: "#faeeda", text: "#412402", label: "Partially achieved" },
    "not-achieved": { bar: "#e24b4a", bg: "#fcebeb", text: "#501313", label: "Not yet achieved" },
    unscored: { bar: "#bbb", bg: "#f4f4f4", text: "#666", label: "Unscored" },
  };

  function goToSession(sessId) {
    setActiveSessionId(sessId);
    setActiveToolId(COURSES[courseId].tools[0].id);
    setView("scoring");
  }

  return (
    <div className="view-content">
      <div className="summary-header-card">
        <div className="student-avatar student-avatar-lg">{activeStudent.name.charAt(0).toUpperCase()}</div>
        <div>
          <div className="student-name-lg">{activeStudent.name}</div>
          <div className="student-meta">
            {activeStudent.studentId && <span>ID: {activeStudent.studentId}</span>}
            <span>{course.code} — {course.name}</span>
            <span>{sessionCount} session{sessionCount !== 1 ? "s" : ""} scored</span>
          </div>
        </div>
      </div>

      {/* Overall semester average */}
      <div className="semester-banner">
        <div className="sem-stat">
          <div className="sem-stat-val" style={{ color: overallPct >= 75 ? "#0f6e56" : overallPct >= 60 ? "#854f0b" : "#a32d2d" }}>
            {avgEarned.toFixed(1)}
          </div>
          <div className="sem-stat-label">Semester avg marks<br/>(out of {avgMax.toFixed(1)} max)</div>
        </div>
        <div className="sem-stat">
          <div className="sem-stat-val">{overallPct.toFixed(1)}%</div>
          <div className="sem-stat-label">Average achievement</div>
        </div>
        <div className="sem-stat">
          <div className="sem-stat-val">{achievedCLOs.length} / {cloNums.length}</div>
          <div className="sem-stat-label">CLOs achieved (≥75%)</div>
        </div>
        <div className="sem-stat">
          <div className="sem-stat-val">{sessionCount}</div>
          <div className="sem-stat-label">Sessions recorded</div>
        </div>
      </div>

      <div className="summary-grid">
        {/* CLO averages */}
        <div className="summary-section">
          <h3 className="section-title">CLO achievement — semester average</h3>
          <div className="clo-summary-list">
            {cloNums.map((n) => {
              const { earned, max } = avgCLO[n];
              const status = cloStatus(earned, max);
              const sc = statusColors[status];
              const pct = max > 0 ? earned / max : 0;
              return (
                <div key={n} className="clo-summary-row">
                  <div className="clo-summary-left">
                    <div className="clo-sum-badge" style={{ background: sc.bg, color: sc.text }}>CLO {n}</div>
                    <div className="clo-sum-plos">{course.clos[n].plos}</div>
                  </div>
                  <div className="clo-summary-center">
                    <div className="clo-sum-desc">{course.clos[n].desc}</div>
                    <div className="progress-bar-bg mt4">
                      <div className="progress-bar-fill" style={{ width: `${Math.min(100, pct * 100)}%`, background: sc.bar }} />
                    </div>
                  </div>
                  <div className="clo-summary-right">
                    <div className="clo-sum-marks">{earned.toFixed(1)}<span className="clo-sum-max">/{max.toFixed(1)}</span></div>
                    <span className="clo-status-badge" style={{ background: sc.bg, color: sc.text }}>{sc.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Session log */}
        <div className="summary-section">
          <h3 className="section-title">Session-by-session breakdown</h3>
          <table className="session-table">
            <thead>
              <tr>
                <th>Session</th>
                <th>Date</th>
                <th>Topic</th>
                <th>Marks</th>
                <th>%</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {sessionTotals.map((s, i) => {
                const pct = s.max > 0 ? s.earned / s.max * 100 : 0;
                const sessId = activeStudent.sessions[i]?.id;
                return (
                  <tr key={i} className="session-table-row">
                    <td><span className="sess-num-pill">#{s.sessionNo}</span></td>
                    <td>{s.date}</td>
                    <td className="topic-cell">{s.topic || <span style={{ opacity: 0.4 }}>—</span>}</td>
                    <td><strong>{s.earned.toFixed(1)}</strong><span style={{ opacity: 0.5 }}>/{s.max.toFixed(1)}</span></td>
                    <td>
                      <span style={{
                        color: pct >= 75 ? "#0f6e56" : pct >= 60 ? "#854f0b" : "#a32d2d",
                        fontWeight: 500
                      }}>{pct.toFixed(0)}%</span>
                    </td>
                    <td>
                      <button className="btn btn-sm btn-ghost" onClick={() => goToSession(sessId)}>
                        Open
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="session-table-total">
                <td colSpan={3}><strong>Semester average</strong></td>
                <td><strong>{avgEarned.toFixed(1)}</strong><span style={{ opacity: 0.5 }}>/{avgMax.toFixed(1)}</span></td>
                <td><strong style={{ color: overallPct >= 75 ? "#0f6e56" : "#854f0b" }}>{overallPct.toFixed(0)}%</strong></td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
