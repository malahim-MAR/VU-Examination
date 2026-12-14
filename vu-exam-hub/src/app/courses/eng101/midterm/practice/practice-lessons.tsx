"use client";

import { useState } from "react";

type Lesson = {
  title: string;
  questions: { q: string; opts: string[]; a: number }[];
};

export function PracticeLessons({ lessons }: { lessons: Lesson[] }) {
  const [selectedLesson, setSelectedLesson] = useState(0);
  const lesson = lessons[selectedLesson];

  return (
    <>
      <label className="block text-sm font-semibold" htmlFor="practice-lesson">Choose a lesson</label>
      <select id="practice-lesson" value={selectedLesson}
        onChange={(event) => setSelectedLesson(Number(event.target.value))}
        className="mt-2 w-full rounded-xl border border-[#838a7f] bg-[#f4f1e8] p-3 dark:bg-[#2b322d]">
        {lessons.map(({ title }, index) => <option value={index} key={title}>{title}</option>)}
      </select>
      {lesson.questions.map((item, index) => (
          <section key={item.q} aria-labelledby={`question-${index}`}
            className="my-5 rounded-2xl bg-[#f4f1e8] p-5 dark:bg-[#2b322d] sm:p-6">
            <h2 id={`question-${index}`} className="mb-3 text-lg leading-relaxed font-semibold">{index + 1}. {item.q}</h2>
            <ol className="grid gap-1 leading-relaxed">
              {item.opts.map((option, i) => (
                <li key={option} className={`rounded-lg px-3 py-2 ${item.a === i ? "bg-[#d9e8d5] font-semibold text-[#255439] dark:bg-[#344e3d] dark:text-[#c8e7ce]" : ""}`}>
                  {String.fromCharCode(65 + i)}. {option}
                  {item.a === i && <span className="ml-2 inline-block text-sm">✓ Correct</span>}
                </li>
              ))}
            </ol>
          </section>
      ))}
    </>
  );
}
