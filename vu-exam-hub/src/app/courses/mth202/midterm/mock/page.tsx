"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import paper from "@/data/mth202-midterm.json";

const questions = paper.quizzes.flatMap(group => group.qs);
const written = paper.subjective;
const key = "mth202-mock-v1";
const card = "my-4 rounded-2xl border border-black/15 p-5 dark:border-white/20";
const button = "rounded-xl bg-[#594487] px-5 py-3 font-semibold text-white";

type Attempt = {
  deadline: number;
  submitted: boolean;
  choices: number[];
  responses: (string | null)[];
  scores: number[];
};

function readAttempt(): Attempt | null {
  const saved = JSON.parse(localStorage.getItem(key) || "null");
  if (!saved || !Number.isFinite(saved.deadline) || typeof saved.submitted !== "boolean"
    || !Array.isArray(saved.choices) || saved.choices.length !== questions.length
    || !saved.choices.every((n: number) => Number.isInteger(n) && n >= -1 && n < 4)
    || !Array.isArray(saved.responses) || saved.responses.length !== written.length
    || !saved.responses.every((v: unknown) => v === null || typeof v === "string")
    || !Array.isArray(saved.scores) || saved.scores.length !== written.length
    || !saved.scores.every((n: number, i: number) => Number.isInteger(n) && n >= 0 && n <= written[i].marks)) return null;
  return { ...saved, submitted: saved.submitted || saved.deadline <= Date.now() };
}

export default function MathMock() {
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [ready, setReady] = useState(false);
  const [storageWarning, setStorageWarning] = useState(false);
  const [remaining, setRemaining] = useState(3600);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = readAttempt();
        setAttempt(saved);
        if (saved) setRemaining(Math.max(0, Math.ceil((saved.deadline - Date.now()) / 1000)));
      } catch { /* A new attempt can start even if saved data is unreadable. */ }
      setReady(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!attempt) return;
    try { localStorage.setItem(key, JSON.stringify(attempt)); }
    catch {
      const timer = window.setTimeout(() => setStorageWarning(true), 0);
      return () => clearTimeout(timer);
    }
  }, [attempt]);

  const deadline = attempt?.deadline;
  const submitted = attempt?.submitted;
  useEffect(() => {
    if (!deadline || submitted) return;
    const timer = window.setInterval(() => {
      const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemaining(seconds);
      if (!seconds) setAttempt(a => a && { ...a, submitted: true });
    }, 250);
    return () => clearInterval(timer);
  }, [deadline, submitted]);

  function start() {
    setRemaining(3600);
    setAttempt({ deadline: Date.now() + 3600000, submitted: false,
      choices: questions.map(() => -1), responses: written.map(() => null), scores: written.map(() => 0) });
    window.scrollTo(0, 0);
  }

  function edit(update: (a: Attempt) => Attempt) {
    setAttempt(a => {
      if (!a || a.submitted) return a;
      return Date.now() >= a.deadline ? { ...a, submitted: true } : update(a);
    });
  }

  const correct = questions.filter((q, i) => attempt?.choices[i] === q.a).length;
  const objective = Math.min(correct, 22);
  const subjective = attempt?.scores.reduce((sum, score) => sum + score, 0) ?? 0;
  return (
    <main className="mx-auto max-w-3xl px-5 pt-8 pb-32">
      <Link href="/courses/mth202/midterm" className="text-sm underline">← MTH202 study guide</Link>
      <h1 className="mt-6 font-serif text-4xl font-semibold">Discrete Mathematics mock exam</h1>
      <p className="my-4">Lectures 1–22 · 60 minutes · 38 marks</p>
      {storageWarning && <p role="alert">Browser storage is unavailable. Keep this page open to retain your answers.</p>}
      {!ready ? <p>Loading saved attempt…</p> : !attempt ? <section className={card}>
        <h2 className="text-xl font-semibold">Fall 2026 practice paper</h2>
        <p className="my-4">Answer 27 MCQs for up to 22 marks. Choose up to two of three questions in each written group for a further 16 marks. After submission, use the model solutions to mark your written answers.</p>
        <p className="mb-5">This paper uses the study guide’s practice questions. Your attempt saves in this browser and submits when time runs out.</p>
        <button className={button} onClick={start}>Start 60-minute exam</button>
      </section> : <>
        {attempt.submitted ? <section className={card} aria-label="Mock result">
          <h2 className="text-2xl font-semibold">Practice score · {objective + subjective}/38</h2>
          <p className="my-2">Section A · {objective}/22 ({correct} of 27 correct)</p>
          <p>Section B · {subjective}/16 self-assessed. Award marks below using each solution. Written marks start at zero.</p>
          <button className={button + " mt-4"} onClick={start}>Retake paper</button>
        </section> : <div className="sticky top-0 z-10 rounded-xl bg-[#594487] p-3 text-center text-white" role="timer">
          Time remaining · {Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, "0")}
        </div>}
        <h2 className="mt-8 text-2xl font-semibold">Section A · Objective</h2>
        <p>Answer all 27 questions. Your best 22 count.</p>
        {questions.map((q, i) => <fieldset key={q.q} className={card}>
          <legend className="px-1 font-semibold">{i + 1}. {q.q}</legend>
          {q.opts.map((opt, j) => <label key={opt} className="block py-1">
            <input type="radio" name={"mcq-" + i} disabled={attempt.submitted} checked={attempt.choices[i] === j}
              onChange={() => edit(a => ({ ...a, choices: a.choices.map((v, k) => k === i ? j : v) }))} /> {opt}
          </label>)}
          {attempt.submitted && <p className="mt-3"><strong>{q.opts[q.a]}</strong> · {q.exp}</p>}
        </fieldset>)}
        <h2 className="mt-8 text-2xl font-semibold">Section B · Subjective</h2>
        {[3, 5].map(marks => {
          const count = written.filter((q, i) => q.marks === marks && attempt.responses[i] !== null).length;
          return <section key={marks}>
            <h3 className="mt-5 font-semibold">{marks}-mark questions · {count} of 2 selected</h3>
            {written.map((q, i) => {
              if (q.marks !== marks) return null;
              const response = attempt.responses[i];
              return <div key={q.question} className={card}>
                <label className="font-semibold">
                  <input type="checkbox" checked={response !== null} disabled={attempt.submitted || (response === null && count >= 2)}
                    onChange={() => edit(a => ({ ...a, responses: a.responses.map((r, k) => k === i ? (r === null ? "" : null) : r) }))} /> {q.question}
                </label>
                {response !== null && <textarea aria-label={"Answer for " + q.question} rows={4} readOnly={attempt.submitted} value={response}
                  onChange={e => { const value = e.target.value; edit(a => ({ ...a, responses: a.responses.map((r, k) => k === i ? value : r) })); }}
                  className="mt-4 w-full rounded-lg border p-3" />}
                {attempt.submitted && <><p className="my-3 whitespace-pre-line">{q.answer}</p>
                  {response?.trim() && <label>Self-assessed marks <select value={attempt.scores[i]} className="rounded border p-1" onChange={e => {
                    const value = Number(e.target.value);
                    setAttempt(a => a && { ...a, scores: a.scores.map((s, k) => k === i ? value : s) });
                  }}>{Array.from({ length: marks + 1 }, (_, n) => <option key={n}>{n}</option>)}</select> / {marks}</label>}
                </>}
              </div>;
            })}
          </section>;
        })}
        {!attempt.submitted && <button className={button} onClick={() => {
          if (window.confirm("Submit your answers and finish this attempt?")) {
            edit(a => ({ ...a, submitted: true }));
            window.scrollTo(0, 0);
          }
        }}>Submit paper</button>}
      </>}
    </main>
  );
}
