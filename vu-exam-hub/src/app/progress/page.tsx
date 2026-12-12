"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import cs101Data from "@/data/cs101-midterm.json";
import cs201Data from "@/data/cs201-midterm.json";
import eng101Data from "@/data/eng101-midterm.json";

interface StoredState {
  done: Record<number, boolean>;
  best: Record<number, number>;
}

export default function ProgressPage() {
  const [courseId, setCourseId] = useState("cs201");
  return (
    <>
      <div className="mx-auto max-w-4xl px-5 pt-8 sm:px-8">
        <label htmlFor="progress-course" className="mr-3 text-sm">Course</label>
        <select id="progress-course" value={courseId} onChange={(event) => setCourseId(event.target.value)} className="rounded-lg border border-black/15 bg-white p-2 text-sm text-black dark:bg-[#1C1C1E] dark:text-white">
          <option value="cs201">CS201 · Introduction to Programming</option>
          <option value="cs101">CS101 · Introduction to Computing</option>
          <option value="eng101">ENG101 · English Comprehension</option>
        </select>
      </div>
      <CourseProgress key={courseId} courseId={courseId} />
    </>
  );
}

function CourseProgress({ courseId }: { courseId: string }) {
  const courseCode = courseId.toUpperCase();
  const data = courseId === "eng101" ? eng101Data : courseId === "cs201" ? cs201Data : cs101Data;
  const [state, setState] = useState<StoredState>({ done: {}, best: {} });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(`${courseId}-study`);
      if (raw) {
        const parsed = JSON.parse(raw);
        setState({
          done: parsed.done || {},
          best: parsed.best || {},
        });
      }
    } catch {
      // ignore
    }
  }, [courseId]);

  const totalTopics = data.study.chapters.reduce(
    (acc, c) => acc + c.topics.length,
    0
  );
  const doneTopics = Object.values(state.done).filter(Boolean).length;
  const quizzes = data.quizzes;
  const takenCount = Object.keys(state.best).length;
  const avgPct = takenCount
    ? Math.round(
        (Object.entries(state.best).reduce((acc, [i, score]) => {
          const q = quizzes[Number(i)];
          return acc + (q ? score / q.qs.length : 0);
        }, 0) /
          takenCount) *
          100
      )
    : 0;

  return (
    <main className="mx-auto w-full max-w-4xl px-5 pt-10 pb-28 sm:px-8 sm:pt-14">
      <header className="mb-8">
        <div className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73] dark:text-[#8E8E93]">
          Study Tracker
        </div>
        <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] sm:text-4xl">
          Your Progress
        </h1>
        <p className="mt-2 text-[15px] text-[#6E6E73] dark:text-[#A1A1A6]">
          Saved locally in your browser for {courseCode} Midterm.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-[22px] border border-black/[0.07] dark:border-white/[0.09] bg-white dark:bg-[#1C1C1E] p-5">
          <div className="font-serif text-3xl font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
            {doneTopics}/{totalTopics}
          </div>
          <div className="mt-1 text-xs text-[#6E6E73] dark:text-[#98989D]">
            {courseCode} Topics Completed
          </div>
        </div>
        <div className="rounded-[22px] border border-black/[0.07] dark:border-white/[0.09] bg-white dark:bg-[#1C1C1E] p-5">
          <div className="font-serif text-3xl font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
            {takenCount}/{quizzes.length}
          </div>
          <div className="mt-1 text-xs text-[#6E6E73] dark:text-[#98989D]">
            Midterm Quizzes Taken
          </div>
        </div>
        <div className="rounded-[22px] border border-black/[0.07] dark:border-white/[0.09] bg-white dark:bg-[#1C1C1E] p-5">
          <div className="font-serif text-3xl font-semibold text-[#3F6B5B] dark:text-[#8FBFA9]">
            {takenCount ? `${avgPct}%` : "–"}
          </div>
          <div className="mt-1 text-xs text-[#6E6E73] dark:text-[#98989D]">
            Average Best Score
          </div>
        </div>
      </section>

      <section className="mt-6 rounded-[24px] border border-black/[0.07] dark:border-white/[0.09] bg-white dark:bg-[#1C1C1E] p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
            {courseCode} Quiz Breakdown
          </h2>
          <Link
            href={`/courses/${courseId}/midterm`}
            className="text-xs font-medium text-[#3F6B5B] dark:text-[#8FBFA9] hover:underline"
          >
            Open Study Guide →
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {quizzes.map((q, i) => {
            const best = state.best[i];
            return (
              <Link
                key={i}
                href={`/courses/${courseId}/midterm#q${i + 1}`}
                className="rounded-2xl border border-black/[0.06] dark:border-white/[0.08] bg-[#FAF8F4] dark:bg-[#252726] p-3.5 transition-colors hover:border-[#3F6B5B]/50"
              >
                <div className="text-xs font-medium text-[#6E6E73] dark:text-[#98989D]">
                  Quiz {i + 1} · T{q.from}–{q.to}
                </div>
                <div className="mt-1 font-serif text-xl font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  {best != null ? `${best}/${q.qs.length}` : `${q.qs.length} Qs`}
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
