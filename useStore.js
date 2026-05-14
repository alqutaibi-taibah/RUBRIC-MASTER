// src/hooks/useStore.js
import { useState, useEffect, useCallback } from "react";
import { COURSES, computeCLOMarks, computeTotal, cloStatus } from "../data/courses";

const STORAGE_KEY = "rubric_clo_tracker_v1";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

function emptyScores(courseId) {
  const course = COURSES[courseId];
  const scores = {};
  course.tools.forEach((tool) => {
    scores[tool.id] = {};
    tool.criteria.forEach((_, ci) => {
      scores[tool.id][ci] = null;
    });
  });
  return scores;
}

function newSession(courseId, sessionNo) {
  return {
    id: Date.now(),
    sessionNo,
    date: new Date().toISOString().split("T")[0],
    topic: "",
    scores: emptyScores(courseId),
    notes: "",
    locked: false,
  };
}

function defaultStudent(courseId) {
  return {
    id: Date.now(),
    name: "",
    studentId: "",
    courseId,
    sessions: [newSession(courseId, 1)],
    createdAt: new Date().toISOString(),
  };
}

export function useStore() {
  const [courseId, setCourseIdRaw] = useState("895");
  const [students, setStudents] = useState([]);
  const [activeStudentId, setActiveStudentId] = useState(null);
  const [activeSessionId, setActiveSessionId] = useState(null);
  const [activeToolId, setActiveToolId] = useState(null);
  const [view, setView] = useState("roster"); // roster | scoring | summary | semester

  // Load from localStorage on mount
  useEffect(() => {
    const saved = loadState();
    if (saved) {
      setCourseIdRaw(saved.courseId || "895");
      setStudents(saved.students || []);
      setActiveStudentId(saved.activeStudentId || null);
      setView(saved.view || "roster");
    }
  }, []);

  // Persist whenever state changes
  useEffect(() => {
    saveState({ courseId, students, activeStudentId, view });
  }, [courseId, students, activeStudentId, view]);

  // Derived
  const course = COURSES[courseId];
  const activeStudent = students.find((s) => s.id === activeStudentId) || null;
  const activeSession = activeStudent?.sessions.find((s) => s.id === activeSessionId) || null;

  const setCourseId = useCallback((id) => {
    setCourseIdRaw(id);
    setStudents([]);
    setActiveStudentId(null);
    setView("roster");
  }, []);

  // ── Student management ──
  const addStudent = useCallback((name, studentId) => {
    const s = { ...defaultStudent(courseId), name, studentId, id: Date.now() };
    setStudents((prev) => [...prev, s]);
    return s.id;
  }, [courseId]);

  const updateStudent = useCallback((studentId, patch) => {
    setStudents((prev) => prev.map((s) => s.id === studentId ? { ...s, ...patch } : s));
  }, []);

  const deleteStudent = useCallback((studentId) => {
    setStudents((prev) => prev.filter((s) => s.id !== studentId));
    if (activeStudentId === studentId) {
      setActiveStudentId(null);
      setView("roster");
    }
  }, [activeStudentId]);

  // ── Session management ──
  const addSession = useCallback((studentId) => {
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id !== studentId) return s;
        const nextNo = s.sessions.length + 1;
        const sess = newSession(courseId, nextNo);
        return { ...s, sessions: [...s.sessions, sess] };
      })
    );
  }, [courseId]);

  const updateSession = useCallback((studentId, sessionId, patch) => {
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id !== studentId) return s;
        return {
          ...s,
          sessions: s.sessions.map((sess) =>
            sess.id === sessionId ? { ...sess, ...patch } : sess
          ),
        };
      })
    );
  }, []);

  const deleteSession = useCallback((studentId, sessionId) => {
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id !== studentId) return s;
        return { ...s, sessions: s.sessions.filter((sess) => sess.id !== sessionId) };
      })
    );
  }, []);

  const setScore = useCallback((studentId, sessionId, toolId, critIdx, level) => {
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id !== studentId) return s;
        return {
          ...s,
          sessions: s.sessions.map((sess) => {
            if (sess.id !== sessionId) return sess;
            const newScores = {
              ...sess.scores,
              [toolId]: {
                ...(sess.scores[toolId] || {}),
                [critIdx]: sess.scores[toolId]?.[critIdx] === level ? null : level,
              },
            };
            return { ...sess, scores: newScores };
          }),
        };
      })
    );
  }, []);

  // ── Computed analytics ──
  const getSessionCLOMarks = useCallback(
    (studentId, sessionId) => {
      const student = students.find((s) => s.id === studentId);
      const session = student?.sessions.find((sess) => sess.id === sessionId);
      if (!session) return {};
      return computeCLOMarks(courseId, session.scores);
    },
    [students, courseId]
  );

  const getSemesterSummary = useCallback(
    (studentId) => {
      const student = students.find((s) => s.id === studentId);
      if (!student) return null;
      const cloNums = Object.keys(course.clos);
      const sessionCount = student.sessions.length;

      // Average CLO marks across sessions
      const avgCLO = {};
      cloNums.forEach((n) => (avgCLO[n] = { earned: 0, max: 0 }));

      student.sessions.forEach((sess) => {
        const cloMarks = computeCLOMarks(courseId, sess.scores);
        cloNums.forEach((n) => {
          avgCLO[n].earned += cloMarks[n].earned / sessionCount;
          avgCLO[n].max += cloMarks[n].max / sessionCount;
        });
      });

      // Average total per session
      const sessionTotals = student.sessions.map((sess) => {
        const { earned, max } = computeTotal(courseId, sess.scores);
        return { sessionNo: sess.sessionNo, date: sess.date, topic: sess.topic, earned, max };
      });

      const avgEarned = sessionTotals.reduce((a, s) => a + s.earned, 0) / sessionCount;
      const avgMax = sessionTotals.reduce((a, s) => a + s.max, 0) / sessionCount;

      const achievedCLOs = cloNums.filter((n) => {
        const { earned, max } = avgCLO[n];
        return cloStatus(earned, max) === "achieved";
      });

      return { avgCLO, sessionTotals, avgEarned, avgMax, achievedCLOs, sessionCount };
    },
    [students, courseId, course]
  );

  // ── Export ──
  const exportJSON = useCallback(() => {
    const data = { courseId, course: course.name, exportedAt: new Date().toISOString(), students };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${courseId}_rubric_data_${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [courseId, course, students]);

  const exportCSV = useCallback(() => {
    const cloNums = Object.keys(course.clos);
    const headers = ["Student Name", "Student ID", "Session No", "Date", "Topic", "Total Earned", "Total Max", ...cloNums.map((n) => `CLO ${n} Earned`), ...cloNums.map((n) => `CLO ${n} Max`)];
    const rows = [];
    students.forEach((s) => {
      s.sessions.forEach((sess) => {
        const cloMarks = computeCLOMarks(courseId, sess.scores);
        const { earned, max } = computeTotal(courseId, sess.scores);
        rows.push([
          s.name, s.studentId, sess.sessionNo, sess.date, sess.topic,
          earned.toFixed(1), max.toFixed(1),
          ...cloNums.map((n) => cloMarks[n].earned.toFixed(1)),
          ...cloNums.map((n) => cloMarks[n].max.toFixed(1)),
        ]);
      });
    });
    const csv = [headers, ...rows].map((r) => r.map((v) => `"${v}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${courseId}_rubric_export_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }, [courseId, course, students]);

  return {
    // State
    courseId, setCourseId, course, students,
    activeStudentId, setActiveStudentId,
    activeSessionId, setActiveSessionId,
    activeToolId, setActiveToolId,
    activeStudent, activeSession,
    view, setView,
    // Actions
    addStudent, updateStudent, deleteStudent,
    addSession, updateSession, deleteSession, setScore,
    // Analytics
    getSessionCLOMarks, getSemesterSummary,
    // Export
    exportJSON, exportCSV,
  };
}
