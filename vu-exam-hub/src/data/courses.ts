export type ExamPhase = "Midterm" | "Final";

export interface Course {
  id: string;
  code: string;
  title: string;
  category: string;
  semester: string;
  phase: ExamPhase;
  description: string;
  accentColor: string;
  midterm: {
    available: boolean;
    subtitle: string;
    topicsCount?: number;
    quizzesCount?: number;
    mcqsCount?: number;
  };
  final: {
    available: boolean;
    subtitle: string;
    topicsCount?: number;
    quizzesCount?: number;
  };
}

export const BSSE_COURSES: Course[] = [
  {
    id: "cs101",
    code: "CS101",
    title: "Introduction to Computing",
    category: "Core Computing",
    semester: "Semester 1",
    phase: "Midterm",
    description:
      "Search techniques, number systems, binary & floating point, CPU architecture, OS concepts, and networking.",
    accentColor: "#3F6B5B",
    midterm: {
      available: true,
      subtitle: "Fall 2026 Midterm · Dec 07, 2026 · 60 min, 50 MCQs, best 40 graded",
      topicsCount: 81,
      quizzesCount: 8,
      mcqsCount: 127,
    },
    final: {
      available: false,
      subtitle: "Final term syllabus & past paper summaries (Topics 82+)",
    },
  },
  {
    id: "eng101",
    code: "ENG101",
    title: "English Comprehension",
    category: "Communication",
    semester: "Semester 1",
    phase: "Midterm",
    description:
      "Reading comprehension, vocabulary building, sentence structure, paragraph unity, and academic writing.",
    accentColor: "#2563EB",
    midterm: {
      available: true,
      subtitle: "Lessons 1–20 · 60 min · 50 MCQs · best 40 graded",
      topicsCount: 20,
      quizzesCount: 4,
      mcqsCount: 60,
    },
    final: {
      available: false,
      subtitle: "Final term study material · Syllabus to be confirmed",
    },
  },
  {
    id: "mth202",
    code: "MTH202",
    title: "Discrete Mathematics",
    category: "Mathematics",
    semester: "Semester 1",
    phase: "Midterm",
    description: "Logic, sets, relations, functions, sequences, series, and recursive definitions.",
    accentColor: "#594487",
    midterm: {
      available: true,
      subtitle: "Fall 2026 · Lectures 1–22 · 60 minutes · 38 marks",
      topicsCount: 22,
      quizzesCount: 5,
      mcqsCount: 27,
    },
    final: { available: false, subtitle: "Final term study material · Syllabus to be confirmed" },
  },
  {
    id: "mth101",
    code: "MTH101",
    title: "Calculus and Analytical Geometry",
    category: "Mathematics",
    semester: "Semester 1",
    phase: "Midterm",
    description:
      "Functions, limits, continuity, derivatives, applications of differentiation, and analytical geometry.",
    accentColor: "#7C3AED",
    midterm: {
      available: false,
      subtitle: "Lectures 1–22 · Limits, derivatives & curve sketching",
    },
    final: {
      available: false,
      subtitle: "Lectures 23–45 · Integration, series & conic sections",
    },
  },
  {
    id: "pak301",
    code: "PAK301",
    title: "Pakistan Studies",
    category: "Humanities",
    semester: "Semester 1",
    phase: "Midterm",
    description:
      "Ideology of Pakistan, historical constitutional developments, geography, and socio-political foundations.",
    accentColor: "#059669",
    midterm: {
      available: false,
      subtitle: "Lectures 1–15 · Ideology, 1857–1947 movement & creation",
    },
    final: {
      available: false,
      subtitle: "Lectures 16–30 · Constitution, foreign policy & economy",
    },
  },
  {
    id: "isl202",
    code: "ISL202",
    title: "Islamic Studies",
    category: "Humanities",
    semester: "Semester 1",
    phase: "Midterm",
    description:
      "Quranic teachings, Hadith, Seerah, Islamic ethics, social values, and foundational principles.",
    accentColor: "#D97706",
    midterm: {
      available: false,
      subtitle: "Topics 1–12 · Fundamentals of faith, Quran & Sunnah",
    },
    final: {
      available: false,
      subtitle: "Topics 13–24 · Islamic civilization, ethics & law",
    },
  },
  {
    id: "cs201",
    code: "CS201",
    title: "Introduction to Programming",
    category: "Programming",
    semester: "Semester 1",
    phase: "Midterm",
    description:
      "C/C++ fundamentals, control structures, functions, arrays, pointers, structures, and file handling.",
    accentColor: "#DC2626",
    midterm: {
      available: true,
      subtitle: "Fall 2026 Midterm · Lectures 1–18 · 60 min · 38 marks",
      topicsCount: 18,
      quizzesCount: 6,
      mcqsCount: 60,
    },
    final: {
      available: false,
      subtitle: "Final term study material · Syllabus to be confirmed",
    },
  },
];

export function getCourseById(id: string): Course | undefined {
  return BSSE_COURSES.find((c) => c.id.toLowerCase() === id.toLowerCase());
}
