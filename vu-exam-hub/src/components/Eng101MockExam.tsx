"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import data from "@/data/eng101-midterm.json";

type Question = (typeof data.quizzes)[number]["qs"][number];
type Session = { questions: Question[]; answers: Record<number, number>; deadline: number; submitted: boolean };
const KEY = "eng101-mock-v1";
const bank = data.quizzes.flatMap((group) => group.qs);

function shuffle<T,>(values: T[]): T[] {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function Eng101MockExam() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [remaining, setRemaining] = useState(3600);
  const [index, setIndex] = useState(0);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [storageWarning, setStorageWarning] = useState(false);

  useEffect(() => {
    // Restore in a callback so loading saved state does not block initial paint.
    const timer = window.setTimeout(() => {
      try {
        const saved = JSON.parse(localStorage.getItem(KEY) || "null") as Session | null;
        if (saved && Array.isArray(saved.questions) && saved.questions.length === 50 &&
          saved.questions.every((q) => bank.some((b) => b.q === q.q && b.a === q.a && JSON.stringify(b.opts) === JSON.stringify(q.opts))) &&
          saved.answers && typeof saved.answers === "object" &&
          Object.entries(saved.answers).every(([key, value]) => Number.isInteger(Number(key)) && Number(key) >= 0 && Number(key) < 50 && Number.isInteger(value) && value >= 0 && value < 4) &&
          Number.isFinite(saved.deadline) && typeof saved.submitted === "boolean") {
          const seconds = Math.max(0, Math.ceil((saved.deadline - Date.now()) / 1000));
          setSession({ ...saved, submitted: saved.submitted || seconds === 0 });
          setRemaining(seconds);
        }
      } catch { /* A malformed saved attempt must not prevent a new one. */ }
      setReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!session || session.submitted) return;
    const tick = () => {
      const seconds = Math.max(0, Math.ceil((session.deadline - Date.now()) / 1000));
      setRemaining(seconds);
      if (!seconds) setSession((current) => current ? { ...current, submitted: true } : current);
    };
    const timer = window.setInterval(tick, 250);
    return () => window.clearInterval(timer);
  }, [session]);

  useEffect(() => {
    if (!ready || !session) return;
    try { localStorage.setItem(KEY, JSON.stringify(session)); }
    catch { window.setTimeout(() => setStorageWarning(true), 0); }
  }, [session, ready]);

  function start() {
    // Two questions from every lesson, plus one extra from ten lessons.
    const required: Question[] = [];
    const extras: Question[] = [];
    for (let lesson = 1; lesson <= 20; lesson++) {
      const questions = shuffle(bank.filter((q) => q.lesson === lesson));
      required.push(...questions.slice(0, 2));
      extras.push(...questions.slice(2));
    }
    setSession({ questions: shuffle([...required, ...shuffle(extras).slice(0, 10)]), answers: {}, deadline: Date.now() + 3600_000, submitted: false });
    setRemaining(3600);
    setIndex(0);
    setConfirmSubmit(false);
  }

  const button = "rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm font-medium hover:border-[var(--accent)] disabled:opacity-40";
  const answered = session ? Object.keys(session.answers).length : 0;
  const correct = session?.questions.reduce((sum, q, i) => sum + Number(session.answers[i] === q.a), 0) ?? 0;
  const question = session?.questions[index];

  return (
    <main className="study-shell min-h-dvh bg-[var(--bg)] px-5 pt-8 pb-32 text-[var(--text)] sm:px-8">
      <div className="mx-auto max-w-4xl">
        <Link href="/courses/eng101/midterm" className="text-sm text-[var(--accent)] underline">← ENG101 study guide</Link>
        <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">English Comprehension · Lessons 1–20</p>
        <h1 className="mt-3 font-serif text-4xl font-semibold">Midterm mock exam</h1>
        <p className="mt-3 text-[var(--muted)]">50 MCQs · 60 minutes · 1 mark each · best 40 graded · no subjective questions</p>
        {storageWarning && <p role="status" className="mt-4 rounded-xl bg-[var(--bad)] p-4 text-sm">Browser storage is unavailable. Keep this page open to retain your attempt.</p>}

        {!ready ? <p className="mt-8" role="status">Loading your saved attempt…</p> : !session ? (
          <section className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
            <h2 className="text-xl font-semibold">Put your understanding into practice.</h2>
            <p className="mt-3 leading-relaxed">You’ll receive questions from all 20 lessons. Move freely between questions and change answers before submitting. Answers and explanations appear only after submission. The timer continues if you leave or refresh, and the exam submits automatically when time expires.</p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">Your mark is capped at 40: 35 correct earns 35/40; 45 correct earns 40/40. Unanswered questions earn zero. This mock uses the same 60 original questions as the practice quizzes; it is not an official VU paper.</p>
            <button onClick={start} className={`${button} mt-6`}>Start 60-minute exam →</button>
          </section>
        ) : session.submitted ? (
          <section className="mt-8">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <h2 className="text-xl font-semibold">Your result</h2>
              <p className="mt-3 text-5xl font-semibold">{Math.min(correct, 40)}<span className="text-2xl text-[var(--muted)]"> / 40</span></p>
              <p className="mt-3">{correct}/50 correct · {answered - correct} incorrect · {50 - answered} unanswered</p>
              <p className="mt-2 text-sm text-[var(--muted)]">Best-40 grading caps your mark at 40. Review mistakes below before taking another attempt.</p>
              <button onClick={start} className={`${button} mt-5`}>Start a new attempt</button>
            </div>
            <h2 className="mt-8 text-xl font-semibold">Answer review</h2>
            {session.questions.map((q, i) => (
              <article key={q.q} className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <p className="text-sm font-semibold text-[var(--accent)]">{i + 1}. Lesson {q.lesson} · {session.answers[i] === undefined ? "Unanswered" : session.answers[i] === q.a ? "Correct" : "Incorrect"}</p>
                <h3 className="mt-2 font-semibold">{q.q}</h3>
                <p className="mt-3 text-sm">Your answer: {q.opts[session.answers[i]] ?? "Not answered"}</p>
                <p className="mt-2 text-sm">Correct answer: {q.opts[q.a]}</p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{q.exp}</p>
                <Link href={`/courses/eng101/midterm#t${q.lesson}`} className="mt-3 inline-block text-sm text-[var(--accent)] underline">Review Lesson {q.lesson}</Link>
              </article>
            ))}
          </section>
        ) : question && (
          <section className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[var(--soft)] p-4">
              <p>Question {index + 1}/50 · {answered} answered</p>
              <p role="timer" aria-label="Time remaining" className="font-mono text-xl font-semibold">{String(Math.floor(remaining / 60)).padStart(2, "0")}:{String(remaining % 60).padStart(2, "0")}</p>
            </div>
            <fieldset className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
              <legend className="px-2 text-sm text-[var(--muted)]">Lesson {question.lesson}</legend>
              <h2 className="mb-5 text-xl leading-relaxed">{question.q}</h2>
              {question.opts.map((option, optionIndex) => (
                <label key={option} className={`mt-3 flex cursor-pointer items-start gap-3 rounded-xl border p-4 ${session.answers[index] === optionIndex ? "border-[var(--accent)] bg-[var(--soft)]" : "border-[var(--border)]"}`}>
                  <input type="radio" name={`question-${index}`} value={optionIndex} checked={session.answers[index] === optionIndex} onChange={() => setSession((current) => {
                    if (!current || current.submitted) return current;
                    if (Date.now() >= current.deadline) return { ...current, submitted: true };
                    return { ...current, answers: { ...current.answers, [index]: optionIndex } };
                  })} className="mt-1" />
                  <span>{String.fromCharCode(65 + optionIndex)}. {option}</span>
                </label>
              ))}
            </fieldset>
            <div className="mt-5 flex justify-between gap-3">
              <button disabled={index === 0} onClick={() => setIndex(index - 1)} className={button}>← Previous</button>
              <button disabled={index === 49} onClick={() => setIndex(index + 1)} className={button}>Next →</button>
            </div>
            <nav aria-label="Exam questions" className="mt-6 grid grid-cols-5 gap-2 sm:grid-cols-10">
              {session.questions.map((_, i) => <button key={i} onClick={() => setIndex(i)} aria-current={i === index ? "step" : undefined} aria-label={`Question ${i + 1}, ${session.answers[i] === undefined ? "unanswered" : "answered"}`} className={`rounded-lg border py-2 text-sm ${i === index ? "border-[var(--accent)] ring-2 ring-[var(--accent)]" : "border-[var(--border)]"} ${session.answers[i] !== undefined ? "bg-[var(--good)]" : "bg-[var(--surface)]"}`}>{i + 1}{session.answers[i] !== undefined ? " ✓" : ""}</button>)}
            </nav>
            {confirmSubmit ? <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5" role="alert">
              <p>Submit now? {50 - answered} question(s) are unanswered. You cannot change answers after submission.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button className={button} onClick={() => setSession({ ...session, submitted: true })}>Confirm submission</button>
                <button className={button} onClick={() => setConfirmSubmit(false)}>Keep working</button>
              </div>
            </div> : <button onClick={() => setConfirmSubmit(true)} className={`${button} mt-6`}>Submit exam</button>}
          </section>
        )}
      </div>
    </main>
  );
}
