// src/data/courses.js
// Master data: courses, CLOs, assessment tools, rubric criteria, and grade distribution

export const LEVEL_LABELS = [
  "Needs improvement",
  "Satisfactory",
  "Good",
  "Excellent",
  "Outstanding",
];

export const LEVEL_RANGES = ["< 60", "60–74", "75–84", "85–94", "95–100"];

// Multiplier applied to criterion weight to get marks earned
export const LEVEL_SCORES = [0.30, 0.67, 0.795, 0.895, 0.975];

export const COURSES = {
  "895": {
    code: "SDS 895",
    name: "Literature Review in Prosthodontics III",
    level: "Level V / Year III — Semester 5",
    clos: {
      "2.1": { desc: "Evaluate current literature for multidisciplinary diagnosis and prosthetic treatment procedures, focusing on advanced technologies.", plos: "S1" },
      "2.2": { desc: "Analyze dental literature and methodologies using research skills relevant to prosthodontics.", plos: "S2" },
      "2.3": { desc: "Develop effective communication strategies by reviewing literature on patient interactions and teamwork within dental settings.", plos: "S4" },
      "2.4": { desc: "Utilize advanced digital tools, databases, and dental research software for gathering and analyzing relevant literature.", plos: "S5" },
      "3.1": { desc: "Demonstrate a commitment to leadership and lifelong learning by engaging with current and emerging research in prosthodontics.", plos: "V2" },
    },
    tools: [
      {
        id: "participation",
        label: "Participation",
        fullLabel: "Continuous Evaluation — Participation in Peer Discussions",
        totalMark: 60,
        covers: ["2.1", "2.3", "3.1"],
        marksPerClo: 20, // 60 / 3 CLOs
        criteria: [
          { name: "Frequency & Consistency of Participation", weight: 20, clos: ["2.1", "2.3", "3.1"] },
          { name: "Quality of Contributions (depth, evidence-basis)", weight: 30, clos: ["2.1", "2.2", "2.3"] },
          { name: "Critical Thinking & Analysis", weight: 25, clos: ["2.1", "2.2", "2.4", "3.1"] },
          { name: "Professional Communication & Respectful Discourse", weight: 15, clos: ["2.3", "3.1"] },
          { name: "Engagement with Feedback & Lifelong Learning", weight: 10, clos: ["3.1"] },
        ],
      },
      {
        id: "oral",
        label: "Oral Presentation",
        fullLabel: "Final Individual Oral Presentation",
        totalMark: 30,
        covers: ["2.1", "2.2", "2.3", "2.4", "3.1"],
        marksPerClo: 6, // 30 / 5 CLOs
        criteria: [
          { name: "Content & Scientific Accuracy", weight: 25, clos: ["2.1", "2.2"] },
          { name: "Critical Appraisal (bias, design, evidence hierarchy)", weight: 25, clos: ["2.1", "2.2", "2.4"] },
          { name: "Clinical Relevance (application to practice)", weight: 20, clos: ["2.1", "2.3", "3.1"] },
          { name: "Presentation Structure & Organization", weight: 15, clos: ["2.3", "2.4"] },
          { name: "Communication & Delivery", weight: 10, clos: ["2.3", "3.1"] },
          { name: "Peer Discussion & Response to Questions", weight: 5, clos: ["2.3", "3.1"] },
        ],
      },
      {
        id: "written",
        label: "Written Assignment",
        fullLabel: "Written Critical Appraisal Assignment",
        totalMark: 10,
        covers: ["2.2", "2.4", "3.1"],
        marksPerClo: 3.3, // 10 / 3 CLOs
        criteria: [
          { name: "Article Identification & Background", weight: 10, clos: ["2.2"] },
          { name: "Study Design Analysis", weight: 20, clos: ["2.2", "2.4"] },
          { name: "Risk of Bias & Methodological Rigor", weight: 25, clos: ["2.2", "2.4", "3.1"] },
          { name: "Clinical Implications", weight: 25, clos: ["2.1", "2.3", "3.1"] },
          { name: "Writing Quality & References", weight: 20, clos: ["3.1"] },
        ],
      },
    ],
  },

  "896": {
    code: "SDS 896",
    name: "Literature Review in Prosthodontics IV",
    level: "Level VI / Year III — Semester 6",
    clos: {
      "2.1": { desc: "Apply up-to-date research findings into diagnostic and decision-making strategies for complex prosthetic and esthetic treatment scenarios.", plos: "S1" },
      "2.2": { desc: "Evaluate research articles for methodological rigor and potential biases in studies pertaining to diagnosis and treatment planning.", plos: "S2" },
      "2.3": { desc: "Develop effective communication strategies by reviewing literature on patient interactions and teamwork within dental settings.", plos: "S4" },
      "2.4": { desc: "Utilize advanced digital tools and dental research software for diagnosis and treatment planning formulation.", plos: "S5" },
      "3.1": { desc: "Demonstrate a commitment to leadership and lifelong learning by engaging with current and emerging research in prosthodontics.", plos: "V2" },
    },
    tools: [
      {
        id: "participation",
        label: "Participation",
        fullLabel: "Participation in Peer Discussions",
        totalMark: 10,
        covers: ["2.1", "2.3", "3.1"],
        marksPerClo: 3.3,
        criteria: [
          { name: "Frequency & Consistency of Participation", weight: 20, clos: ["2.1", "2.3", "3.1"] },
          { name: "Quality of Contributions (depth, evidence-basis)", weight: 30, clos: ["2.1", "2.2", "2.3"] },
          { name: "Critical Thinking & Analysis", weight: 25, clos: ["2.1", "2.2", "2.4", "3.1"] },
          { name: "Professional Communication & Respectful Discourse", weight: 15, clos: ["2.3", "3.1"] },
          { name: "Engagement with Feedback & Lifelong Learning", weight: 10, clos: ["3.1"] },
        ],
      },
      {
        id: "oral",
        label: "Oral Presentation",
        fullLabel: "Individual Oral Presentation",
        totalMark: 80,
        covers: ["2.1", "2.2", "2.3", "2.4", "3.1"],
        marksPerClo: 16,
        criteria: [
          { name: "Content & Scientific Accuracy", weight: 25, clos: ["2.1", "2.2"] },
          { name: "Critical Appraisal (bias, design, evidence hierarchy)", weight: 25, clos: ["2.1", "2.2", "2.4"] },
          { name: "Clinical Relevance (application to practice)", weight: 20, clos: ["2.1", "2.3", "3.1"] },
          { name: "Presentation Structure & Organization", weight: 15, clos: ["2.3", "2.4"] },
          { name: "Communication & Delivery", weight: 10, clos: ["2.3", "3.1"] },
          { name: "Peer Discussion & Response to Questions", weight: 5, clos: ["2.3", "3.1"] },
        ],
      },
      {
        id: "written",
        label: "Written Assignment",
        fullLabel: "Evidence Synthesis Written Assignment",
        totalMark: 10,
        covers: ["2.2", "2.4", "3.1"],
        marksPerClo: 3.3,
        criteria: [
          { name: "Literature Search & Selection", weight: 15, clos: ["2.2", "2.4"] },
          { name: "Comparative Analysis across studies", weight: 25, clos: ["2.1", "2.2", "2.4"] },
          { name: "Evidence Appraisal (GRADE / ROBIS)", weight: 25, clos: ["2.2", "2.4", "3.1"] },
          { name: "Clinical Recommendations", weight: 20, clos: ["2.1", "2.3", "3.1"] },
          { name: "Academic Writing & Referencing", weight: 15, clos: ["3.1"] },
        ],
      },
    ],
  },
};

/**
 * Compute CLO marks for a set of criterion scores.
 * scores: { toolId: { criterionIdx: levelIdx | null } }
 * Returns: { cloNum: { earned, max } }
 */
export function computeCLOMarks(courseId, scores) {
  const course = COURSES[courseId];
  const cloNums = Object.keys(course.clos);
  const result = {};
  cloNums.forEach((n) => (result[n] = { earned: 0, max: 0 }));

  course.tools.forEach((tool) => {
    tool.criteria.forEach((c, ci) => {
      const sel = scores?.[tool.id]?.[ci] ?? null;
      c.clos.forEach((cloNum) => {
        if (!result[cloNum]) return;
        const share = c.weight / 100;
        result[cloNum].max += tool.totalMark * share;
        if (sel !== null) {
          result[cloNum].earned += LEVEL_SCORES[sel] * tool.totalMark * share;
        }
      });
    });
  });
  return result;
}

/**
 * Compute total marks earned / max for all scored criteria.
 */
export function computeTotal(courseId, scores) {
  let earned = 0, max = 0;
  const course = COURSES[courseId];
  course.tools.forEach((tool) => {
    tool.criteria.forEach((c, ci) => {
      const sel = scores?.[tool.id]?.[ci] ?? null;
      max += tool.totalMark * (c.weight / 100);
      if (sel !== null) earned += LEVEL_SCORES[sel] * tool.totalMark * (c.weight / 100);
    });
  });
  return { earned, max };
}

export function cloStatus(earned, max) {
  if (max === 0) return "unscored";
  const pct = earned / max;
  if (pct >= 0.75) return "achieved";
  if (pct >= 0.40) return "partial";
  return "not-achieved";
}
