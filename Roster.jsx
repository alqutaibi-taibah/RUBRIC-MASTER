// src/components/Roster.jsx
import { useState } from "react";
import { COURSES } from "../data/courses";

export default function Roster({ store }) {
  const { courseId, setCourseId, students, addStudent, deleteStudent,
    setActiveStudentId, setActiveSessionId, setActiveToolId, setView, exportJSON, exportCSV } = store;
  const [name, setName] = useState("");
  const [sid, setSid] = useState("");
  const [err, setErr] = useState("");

  function handleAdd(e) {
    e.preventDefault();
    if (!name.trim()) { setErr("Student name is required."); return; }
    const id = addStudent(name.trim(), sid.trim());
    setName(""); setSid(""); setErr("");
    setActiveStudentId(id);
    const firstSession = COURSES[courseId];
    setView("scoring");
  }

  function openStudent(student) {
    setActiveStudentId(student.id);
    const lastSession = student.sessions[student.sessions.length - 1];
    setActiveSessionId(lastSession.id);
    setActiveToolId(COURSES[courseId].tools[0].id);
    setView("scoring");
  }

  function openSemester(student, e) {
    e.stopPropagation();
    setActiveStudentId(student.id);
    setView("semester");
  }

  const course = COURSES[courseId];

  return (
    <div className="view-content">
      <div className="roster-top">
        <div className="course-switcher">
          <label className="field-label">Active course</label>
          <div className="course-tabs">
            {Object.values(COURSES).map((c) => (
              <button
                key={c.code}
                className={`course-tab ${courseId === c.code.split(" ")[1] ? "active" : ""}`}
                onClick={() => setCourseId(c.code.split(" ")[1])}
              >
                {c.code}
              </button>
            ))}
          </div>
          <p className="course-subtitle">{course.name} — {course.level}</p>
        </div>

        <div className="export-row">
          <button className="btn btn-ghost" onClick={exportCSV} title="Export all data as CSV">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Export CSV
          </button>
          <button className="btn btn-ghost" onClick={exportJSON} title="Export raw JSON">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Export JSON
          </button>
        </div>
      </div>

      <div className="add-student-card">
        <h2 className="card-title">Add student</h2>
        <form className="add-form" onSubmit={handleAdd}>
          <div className="form-row">
            <div className="field">
              <label className="field-label">Full name *</label>
              <input
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ahmed Al-Rashidi"
              />
            </div>
            <div className="field field-sm">
              <label className="field-label">Student ID</label>
              <input
                className="input"
                value={sid}
                onChange={(e) => setSid(e.target.value)}
                placeholder="e.g. 4211234"
              />
            </div>
            <button className="btn btn-primary" type="submit">Add &amp; start scoring</button>
          </div>
          {err && <p className="err-msg">{err}</p>}
        </form>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.3"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          <p>No students yet. Add the first student above.</p>
        </div>
      ) : (
        <div className="student-list">
          <div className="list-header">
            <span>{students.length} student{students.length !== 1 ? "s" : ""} enrolled</span>
          </div>
          {students.map((s) => {
            const sessionCount = s.sessions.length;
            return (
              <div key={s.id} className="student-row" onClick={() => openStudent(s)}>
                <div className="student-avatar">{s.name.charAt(0).toUpperCase()}</div>
                <div className="student-info">
                  <div className="student-name">{s.name}</div>
                  <div className="student-meta">
                    {s.studentId && <span>{s.studentId}</span>}
                    <span>{sessionCount} session{sessionCount !== 1 ? "s" : ""} scored</span>
                  </div>
                </div>
                <div className="student-actions">
                  <button
                    className="btn btn-sm btn-ghost"
                    onClick={(e) => openSemester(s, e)}
                    title="View semester summary"
                  >
                    Summary
                  </button>
                  <button
                    className="btn btn-sm btn-ghost btn-danger"
                    onClick={(e) => { e.stopPropagation(); deleteStudent(s.id); }}
                    title="Delete student"
                  >
                    ×
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
