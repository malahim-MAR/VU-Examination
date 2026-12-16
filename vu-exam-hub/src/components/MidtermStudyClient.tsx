"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Cs201CrashBanner } from "./Cs201CrashBanner";
import { StudyPoints, type StudyPoint } from "./StudyPoints";
import { cs201QuizPrep } from "@/data/cs201-quiz-prep";
import { cs201Revision } from "@/data/cs201-revision";

export interface TopicData {
  id: string;
  num: number;
  title: string;
  pts: StudyPoint[];
  sourceUrl?: string;
  sourceLabel?: string;
}

export interface ChapterData {
  id: string;
  title: string;
  range: string;
  topics: TopicData[];
}

export interface StudyData {
  subject: string;
  exam: string;
  chapters: ChapterData[];
}

export interface QuizQuestion {
  q: string;
  opts: string[];
  a: number;
  exp: string;
}

export interface QuizGroup {
  from: number;
  to: number;
  qs: QuizQuestion[];
}

export interface MidtermBundle {
  study: StudyData;
  quizzes: QuizGroup[];
  examNotes?: string[];
  subjective?: { marks: number; question: string; answer: string }[];
}

type ThemeMode = "light" | "sepia" | "dark";

interface StoredState {
  done: Record<number, boolean>;
  best: Record<number, number>;
  fs: number;
  theme: ThemeMode | null;
}

type SeqItem = { k: "t" | "q" | "r"; id: number };

const THEMES: ThemeMode[] = ["light", "sepia", "dark"];

function shuffleIndices(length: number): number[] {
  const arr = Array.from({ length }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function MidtermStudyClient({
  data,
  courseId,
  courseCode,
}: {
  data: MidtermBundle;
  courseId: string;
  courseCode: string;
}) {
  const { study, quizzes } = data;
  const storageKey = `${courseId}-study`;

  const flatTopics = useMemo(() => {
    const list: Array<TopicData & { chap: string }> = [];
    study.chapters.forEach((c) => {
      c.topics.forEach((t) => list.push({ ...t, chap: c.title }));
    });
    return list;
  }, [study]);

  const seq = useMemo<SeqItem[]>(() => {
    const items: SeqItem[] = [];
    quizzes.forEach((q, i) => {
      flatTopics
        .filter((t) => t.num >= q.from && t.num <= q.to)
        .forEach((t) => items.push({ k: "t", id: t.num }));
      if (courseId === "cs201") items.push({ k: "r", id: i });
      items.push({ k: "q", id: i });
    });
    return items;
  }, [flatTopics, quizzes, courseId]);

  const hashOf = (it: SeqItem) =>
    it.k + (it.k === "t" ? it.id : it.id + 1);

  const labelOf = (it: SeqItem) =>
    it.k === "t"
      ? flatTopics.find((t) => t.num === it.id)?.title ?? `Topic ${it.id}`
      : it.k === "r" ? `Quick revision for Quiz ${it.id + 1}` : `Quiz ${it.id + 1}`;

  const [state, setState] = useState<StoredState>({
    done: {},
    best: {},
    fs: 19,
    theme: null,
  });
  const [hydrated, setHydrated] = useState(false);
  const [view, setView] = useState<string>("home");
  const [sideOpen, setSideOpen] = useState(false);
  const [systemDark, setSystemDark] = useState(false);

  // Quiz session state
  const [quizOrder, setQuizOrder] = useState<number[]>([]);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [optionOrders, setOptionOrders] = useState<number[][]>([]);
  const [quizAnswers, setQuizAnswers] = useState<
    Array<{ question: QuizQuestion; chosen: number }>
  >([]);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);

  // Load saved state & hash on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        setState((prev) => ({ ...prev, ...parsed }));
      }
    } catch {
      // ignore storage errors
    }

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    setSystemDark(mq.matches);
    const onMq = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener("change", onMq);

    const syncFromHash = () => {
      const h = (window.location.hash || "#home").slice(1);
      setView(h || "home");
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    setHydrated(true);

    return () => {
      mq.removeEventListener("change", onMq);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, [storageKey]);

  // Persist state
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state, hydrated, storageKey]);

  // Reset quiz session whenever switching to a quiz view
  useEffect(() => {
    const m = view.match(/^q(\d+)$/);
    if (m) {
      const qi = Number(m[1]) - 1;
      const group = quizzes[qi];
      if (group) {
        setQuizOrder(shuffleIndices(group.qs.length));
        setOptionOrders(group.qs.map((q) => shuffleIndices(q.opts.length)));
        setQuizIdx(0);
        setQuizScore(0);
        setQuizAnswers([]);
        setSelectedOpt(null);
      }
    }
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [view, quizzes]);

  const navigate = (target: string) => {
    setView(target);
    window.location.hash = target;
    setSideOpen(false);
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  };

  const activeTheme: ThemeMode =
    state.theme ?? (systemDark ? "dark" : "light");

  const cycleTheme = () => {
    const next = THEMES[(THEMES.indexOf(activeTheme) + 1) % THEMES.length];
    setState((s) => ({ ...s, theme: next }));
  };

  const changeFont = (delta: number) => {
    setState((s) => ({
      ...s,
      fs: Math.max(15, Math.min(26, s.fs + delta)),
    }));
  };

  const toggleDone = (num: number) => {
    setState((s) => {
      const nextDone = { ...s.done };
      if (nextDone[num]) {
        delete nextDone[num];
      } else {
        nextDone[num] = true;
      }
      return { ...s, done: nextDone };
    });
  };

  const doneCount = flatTopics.filter((t) => state.done[t.num]).length;
  const quizScoresCount = Object.keys(state.best).length;
  const avgBestPct = quizScoresCount
    ? Math.round(
        (Object.entries(state.best).reduce((acc, [idx, val]) => {
          const q = quizzes[Number(idx)];
          return acc + (q ? val / q.qs.length : 0);
        }, 0) /
          quizScoresCount) *
          100
      )
    : null;

  const nextUnfinished =
    seq.find((it) => it.k === "t" && !state.done[it.id]) ?? seq[0];

  const topicMatch = view.match(/^t(\d+)$/);
  const quizMatch = view.match(/^q(\d+)$/);
  const prepMatch = courseId === "cs201" ? view.match(/^r(\d+)$/) : null;
  const currentPrepIndex = prepMatch ? Number(prepMatch[1]) - 1 : -1;
  const currentPrep = quizzes[currentPrepIndex];

  const currentTopic = topicMatch
    ? flatTopics.find((t) => t.num === Number(topicMatch[1]))
    : undefined;
  const currentQuizIndex = quizMatch ? Number(quizMatch[1]) - 1 : -1;
  const currentQuiz =
    currentQuizIndex >= 0 ? quizzes[currentQuizIndex] : undefined;

  const renderNavFoot = (seqIndex: number) => {
    const prev = seq[seqIndex - 1];
    const next = seq[seqIndex + 1];
    return (
      <div className="mt-11 flex justify-between gap-2.5 border-t border-[var(--border)] pt-5">
        {prev ? (
          <button
            type="button"
            onClick={() => navigate(hashOf(prev))}
            className="max-w-[48%] rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-left text-sm hover:border-[var(--accent)] transition-colors"
          >
            ← {labelOf(prev)}
          </button>
        ) : (
          <span />
        )}
        {next ? (
          <button
            type="button"
            onClick={() => navigate(hashOf(next))}
            className="max-w-[48%] rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-left text-sm hover:border-[var(--accent)] transition-colors"
          >
            {labelOf(next)} →
          </button>
        ) : (
          <span />
        )}
      </div>
    );
  };

  const handleOptionClick = (optIdx: number, question: QuizQuestion) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(optIdx);
    setQuizAnswers((answers) => [...answers, { question, chosen: optIdx }]);
    const isCorrect = optIdx === question.a;
    const nextScore = isCorrect ? quizScore + 1 : quizScore;
    if (isCorrect) {
      setQuizScore(nextScore);
    }

    // If this was the last question, record best score when advancing or right away
    if (quizIdx + 1 >= quizOrder.length && currentQuiz) {
      setState((s) => {
        const prevBest = s.best[currentQuizIndex];
        if (prevBest == null || nextScore > prevBest) {
          return {
            ...s,
            best: { ...s.best, [currentQuizIndex]: nextScore },
          };
        }
        return s;
      });
    }
  };

  const restartQuiz = () => {
    if (!currentQuiz) return;
    setQuizOrder(shuffleIndices(currentQuiz.qs.length));
    setOptionOrders(currentQuiz.qs.map((q) => shuffleIndices(q.opts.length)));
    setQuizIdx(0);
    setQuizScore(0);
    setQuizAnswers([]);
    setSelectedOpt(null);
  };

  return (
    <div
      className="study-shell flex h-dvh w-full overflow-hidden bg-[var(--bg)] text-[var(--text)]"
      data-theme={activeTheme}
      style={{ "--fs": `${state.fs}px` } as React.CSSProperties}
    >
      {/* Mobile Sidebar Backdrop */}
      {sideOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/30 backdrop-blur-[1px] md:hidden"
          onClick={() => setSideOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-[280px] flex-none overflow-y-auto border-r border-[var(--border)] bg-[var(--surface)] px-3.5 pt-6 pb-28 transition-transform duration-200 md:static md:translate-x-0 ${
          sideOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        }`}
      >
        <div className="px-2.5 pb-4 text-[15px] font-semibold">
          {courseCode} Midterm
          <small className="mt-0.5 block text-[12.5px] font-normal text-[var(--muted)]">
            {study.exam}
          </small>
        </div>

        <div className="mx-2.5 h-1 overflow-hidden rounded-full bg-[var(--border)]">
          <div
            className="h-full bg-[var(--accent)] transition-all duration-300"
            style={{
              width: `${Math.round((doneCount / flatTopics.length) * 100)}%`,
            }}
          />
        </div>

        <button
          type="button"
          onClick={() => navigate("home")}
          className={`mt-3 flex w-full items-baseline gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
            view === "home"
              ? "bg-[var(--soft)] font-medium text-[var(--text)]"
              : "text-[var(--muted)] hover:bg-[var(--soft)] hover:text-[var(--text)]"
          }`}
        >
          <span className="w-5 flex-none text-xs opacity-70">⌂</span>
          <span>Overview</span>
          <span className="ml-auto whitespace-nowrap text-xs text-[var(--accent)]">
            {doneCount}/{flatTopics.length}
          </span>
        </button>

        {quizzes.map((q, i) => {
          const groupTopics = flatTopics.filter(
            (t) => t.num >= q.from && t.num <= q.to
          );
          const best = state.best[i];
          const quizKey = `q${i + 1}`;
          return (
            <div key={quizKey}>
              <div className="mt-5 mb-1 px-2.5 text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
                Topics {q.from}–{q.to}
              </div>
              {groupTopics.map((t) => {
                const tKey = `t${t.num}`;
                const isOn = view === tKey;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => navigate(tKey)}
                    className={`flex w-full items-baseline gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-sm leading-snug transition-colors ${
                      isOn
                        ? "bg-[var(--soft)] font-medium text-[var(--text)]"
                        : "text-[var(--muted)] hover:bg-[var(--soft)] hover:text-[var(--text)]"
                    }`}
                  >
                    <span className="w-5 flex-none text-xs opacity-70">
                      {t.num}
                    </span>
                    <span className="flex-1">{t.title}</span>
                    {state.done[t.num] && (
                      <span className="ml-auto whitespace-nowrap text-xs text-[var(--accent)]">
                        ✓
                      </span>
                    )}
                  </button>
                );
              })}

              {courseId === "cs201" && (
                <button
                  type="button"
                  onClick={() => navigate(`r${i + 1}`)}
                  aria-current={view === `r${i + 1}` ? "page" : undefined}
                  className={`mt-1 w-full rounded-lg px-2.5 py-2 text-left text-sm font-medium text-[var(--accent)] ${view === `r${i + 1}` ? "bg-[var(--soft)]" : "hover:bg-[var(--soft)]"}`}
                >
                  Quick revision · Quiz {i + 1}
                </button>
              )}
              <button
                type="button"
                onClick={() => navigate(quizKey)}
                className={`flex w-full items-baseline gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-sm font-medium leading-snug text-[var(--accent)] transition-colors ${
                  view === quizKey
                    ? "bg-[var(--soft)]"
                    : "hover:bg-[var(--soft)]"
                }`}
              >
                <span className="w-5 flex-none text-xs opacity-70">?</span>
                <span>Quiz {i + 1}</span>
                <span className="ml-auto whitespace-nowrap text-xs text-[var(--accent)]">
                  {best != null ? `${best}/${q.qs.length}` : `${q.qs.length} Qs`}
                </span>
              </button>
            </div>
          );
        })}
      </aside>

      {/* Main Content */}
      <main className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <div className="flex items-center gap-2 border-b border-[var(--border)] px-4 py-3 sm:px-5">
          <button
            type="button"
            onClick={() => setSideOpen((o) => !o)}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-sm text-[var(--muted)] hover:text-[var(--text)] md:hidden"
            aria-label="Toggle chapters sidebar"
          >
            ☰
          </button>

          <Link
            href={`/courses/${courseId}`}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[13px] text-[var(--muted)] hover:text-[var(--text)] transition-colors"
          >
            ← {courseCode}
          </Link>

          <span className="flex-1" />

          <button
            type="button"
            onClick={() => changeFont(-1)}
            title="Smaller text"
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-[13px] text-[var(--muted)] hover:text-[var(--text)]"
          >
            A−
          </button>
          <button
            type="button"
            onClick={() => changeFont(1)}
            title="Larger text"
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-[13px] text-[var(--muted)] hover:text-[var(--text)]"
          >
            A+
          </button>
          <button
            type="button"
            onClick={cycleTheme}
            title="Change theme"
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[13px] text-[var(--muted)] hover:text-[var(--text)] capitalize"
          >
            {activeTheme}
          </button>
        </div>

        {/* Scrollable Reader / Quiz Area */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto px-5 pt-8 pb-32 sm:px-6 sm:pt-11"
        >
          <div className="mx-auto max-w-[680px]">
            {/* OVERVIEW */}
            {!currentTopic && !currentQuiz && !currentPrep && (
              <div>
                <div className="mb-2.5 text-[12.5px] tracking-[0.04em] text-[var(--muted)]">
                  {study.subject}
                </div>
                <h1 className="mb-7 font-sans text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl">
                  Midterm study guide
                </h1>
                {courseId === "mth202" && (
                  <Link href="/courses/mth202/midterm/mock" className="my-5 inline-block rounded-lg bg-[var(--accent)] px-4 py-3 font-medium text-[var(--bg)]">
                    Take the 60-minute mock exam →
                  </Link>
                )}
                {courseId === "eng101" && (
                  <section className="mb-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                    <h2 className="text-lg font-semibold">Understand → practise → test yourself</h2>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">20 lesson guides with worked examples, four practice quizzes and a timed exam. Your lesson progress and best practice scores are saved in this browser.</p>
                    <div className="mt-4 flex flex-wrap gap-3 text-sm">
                      <Link href="/courses/eng101/midterm/practice" className="rounded-lg border border-[var(--border)] px-4 py-3 font-medium">Practise 200 MCQs →</Link>
                      <Link href="/courses/eng101/midterm/mock" className="rounded-lg bg-[var(--accent)] px-4 py-3 font-medium text-[var(--bg)]">Take a 60-minute mock exam →</Link>
                      <a href="/handouts/eng101.pdf" target="_blank" rel="noreferrer" className="rounded-lg border border-[var(--border)] px-4 py-3">Open full handout ↗</a>
                    </div>
                  </section>
                )}
                {courseId === "cs201" && <Cs201CrashBanner />}
                {courseId === "cs201" && (
                  <Link href="/courses/cs201/revision" className="mb-5 block rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-base text-[var(--accent)] hover:underline">
                    Questions & answers → <span className="mt-1 block text-sm text-[var(--muted)]">{cs201Revision.reduce((sum, items) => sum + items.length, 0)} answered questions · worked syntax and outputs</span>
                  </Link>
                )}
                <p className="mb-1.5 font-sans text-[17px] leading-[1.7] text-[var(--muted)]">
                  {flatTopics.length} topics in {quizzes.length} parts, with a practice
                  quiz after each part. {quizzes.reduce((sum, quiz) => sum + quiz.qs.length, 0)} MCQs in total.
                </p>
                {courseId === "cs201" && (
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">Short on time? Open Quick revision before each quiz for a focused summary of its three topics, key syntax and common mistakes.</p>
                )}
                {data.examNotes && (
                  <section className="my-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                    <h2 className="font-semibold">Paper pattern & preparation</h2>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--muted)]">
                      {data.examNotes.map((note) => <li key={note}>{note}</li>)}
                    </ul>
                    {data.subjective && <a href="#subjective" className="mt-4 inline-block text-sm underline">Subjective practice & model answers ↓</a>}
                  </section>
                )}

                <div className="my-6 grid grid-cols-3 gap-2 sm:gap-3">
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                    <b className="block font-sans text-2xl font-semibold sm:text-[26px]">
                      {doneCount}/{flatTopics.length}
                    </b>
                    <span className="text-[12.5px] text-[var(--muted)]">
                      Topics done
                    </span>
                  </div>
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                    <b className="block font-sans text-2xl font-semibold sm:text-[26px]">
                      {quizScoresCount}/{quizzes.length}
                    </b>
                    <span className="text-[12.5px] text-[var(--muted)]">
                      Quizzes taken
                    </span>
                  </div>
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                    <b className="block font-sans text-2xl font-semibold sm:text-[26px]">
                      {avgBestPct !== null ? `${avgBestPct}%` : "–"}
                    </b>
                    <span className="text-[12.5px] text-[var(--muted)]">
                      Avg best score
                    </span>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => navigate(hashOf(nextUnfinished))}
                    className="rounded-[10px] border border-[var(--accent)] bg-[var(--accent)] px-4.5 py-2.5 text-sm font-medium text-[var(--bg)] hover:opacity-95 transition-opacity"
                  >
                    {doneCount ? "Continue" : "Start"}:{" "}
                    {labelOf(nextUnfinished)}
                  </button>
                </div>
                {data.subjective && (
                  <section id="subjective" className="mt-10 scroll-mt-6">
                    <h2 className="text-xl font-semibold">Subjective practice</h2>
                    <p className="my-3 text-sm text-[var(--muted)]">Choose at most two questions from each marks group. Write your answer before revealing the model answer. These are original practice questions; self-check your work.</p>
                    {[3, 5].map((marks) => (
                      <div key={marks} className="mt-6">
                        <h3 className="mb-3 font-semibold">{marks}-mark questions · attempt any two</h3>
                        {data.subjective?.filter((q) => q.marks === marks).map((q, i) => (
                          <div key={q.question} className="mb-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                            <p className="whitespace-pre-wrap text-base">{i + 1}. {q.question}</p>
                            <details className="mt-3 text-sm">
                              <summary className="cursor-pointer text-[var(--accent)]">Reveal model answer & marking guide</summary>
                              <pre className="mt-3 whitespace-pre-wrap break-words font-mono leading-relaxed">{q.answer}</pre>
                            </details>
                          </div>
                        ))}
                      </div>
                    ))}
                  </section>
                )}
              </div>
            )}

            {/* TOPIC VIEW */}
            {currentTopic && (
              <div>
                <div className="mb-2.5 text-[12.5px] tracking-[0.04em] text-[var(--muted)]">
                  {currentTopic.chap} · Topic {currentTopic.num} of{" "}
                  {flatTopics.length}
                </div>
                <h1 className="mb-7 font-sans text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl">
                  {currentTopic.title}
                </h1>

                <p className="mb-5 text-sm leading-relaxed text-[var(--muted)]">
                  Read one point at a time. Opening another closes the previous one.
                </p>
                <StudyPoints
                  key={currentTopic.id}
                  topicId={currentTopic.id}
                  points={currentTopic.pts}
                />
                {currentTopic.sourceUrl && (
                  <a href={currentTopic.sourceUrl} target="_blank" rel="noreferrer" className="mt-5 block text-sm text-[var(--accent)] underline">
                    {currentTopic.sourceLabel} ↗
                  </a>
                )}

                <div className="mt-8 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => toggleDone(currentTopic.num)}
                    className={`rounded-[10px] border px-4.5 py-2.5 text-sm font-medium transition-colors ${
                      state.done[currentTopic.num]
                        ? "border-[var(--soft)] bg-[var(--soft)] text-[var(--accent)]"
                        : "border-[var(--accent)] bg-[var(--accent)] text-[var(--bg)]"
                    }`}
                  >
                    {state.done[currentTopic.num] ? "✓ Done" : "Mark as done"}
                  </button>
                </div>

                {renderNavFoot(
                  seq.findIndex(
                    (it) => it.k === "t" && it.id === currentTopic.num
                  )
                )}
              </div>
            )}

            {currentPrep && (
              <section>
                <p className="text-sm text-[var(--muted)]">Topics {currentPrep.from}–{currentPrep.to} · 5–8 minute revision</p>
                <h1 className="mt-2 text-3xl font-bold">Before Quiz {currentPrepIndex + 1}</h1>
                <p className="mt-4 leading-relaxed text-[var(--muted)]">Read the key facts, check the traps, then trace the syntax once before starting. These notes target the concepts in this practice quiz.</p>
                <button type="button" onClick={() => navigate(`q${currentPrepIndex + 1}`)} className="mt-5 rounded-lg bg-[var(--accent)] px-4 py-3 font-medium text-[var(--bg)]">Start Quiz {currentPrepIndex + 1} →</button>
                <p className="mt-5 text-sm text-[var(--muted)]">C++ fragments belong inside main unless a function definition is shown. Use &lt;iostream&gt; for std::cout. Complete programs include their headers; Lecture 1 uses pseudocode.</p>
                <div className="mt-6 space-y-6">
                  {flatTopics.filter((topic) => topic.num >= currentPrep.from && topic.num <= currentPrep.to).map((topic) => {
                    const prep = cs201QuizPrep[topic.num - 1];
                    const example = prep.questions[0];
                    return (
                      <article key={topic.id} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                        <h2 className="text-xl font-semibold">{topic.title}</h2>
                        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">{prep.remember.map((point) => <li key={point}>{point}</li>)}</ul>
                        <p className="mt-4 rounded-lg bg-[var(--soft)] p-3 leading-relaxed"><strong>Quiz trap: </strong>{prep.trap}</p>
                        <h3 className="mt-5 font-semibold">Syntax to practise: {example.question}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{example.answer}</p>
                        <pre className="mt-3 overflow-x-auto rounded-lg bg-[var(--soft)] p-4 text-sm leading-6"><code>{example.code}</code></pre>
                        {example.output && <p className="mt-3 whitespace-pre-wrap text-sm"><strong>Check: </strong>{example.output}</p>}
                        <div className="mt-4 flex flex-wrap gap-4 text-sm text-[var(--accent)]">
                          <button type="button" className="underline" onClick={() => navigate(`t${topic.num}`)}>Read full topic</button>
                          <Link className="underline" href={`/courses/cs201/revision#topic-${topic.num}`}>More answered questions →</Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
                {renderNavFoot(seq.findIndex((it) => it.k === "r" && it.id === currentPrepIndex))}
              </section>
            )}

            {/* QUIZ VIEW */}
            {currentQuiz && (
              <div>
                {courseId === "cs201" && (
                  <button type="button" onClick={() => navigate(`r${currentQuizIndex + 1}`)} className="mb-5 text-sm text-[var(--accent)] underline">← Review the three-topic summary (leaving resets this attempt)</button>
                )}
                {quizIdx < quizOrder.length ? (
                  (() => {
                    const q = currentQuiz.qs[quizOrder[quizIdx]];
                    if (!q) return null;
                    const parts = q.q.split("\n");
                    return (
                      <div>
                        <div className="mb-2.5 text-[12.5px] tracking-[0.04em] text-[var(--muted)]">
                          Quiz {currentQuizIndex + 1} · Topics{" "}
                          {currentQuiz.from}–{currentQuiz.to}
                        </div>

                        <div className="mb-3.5 flex justify-between text-[13px] text-[var(--muted)]">
                          <span>
                            Question {quizIdx + 1} of {quizOrder.length}
                          </span>
                          <span>{quizScore} correct</span>
                        </div>

                        <div className="mb-7 h-1 overflow-hidden rounded-full bg-[var(--border)]">
                          <div
                            className="h-full bg-[var(--accent)] transition-all duration-200"
                            style={{
                              width: `${(quizIdx / quizOrder.length) * 100}%`,
                            }}
                          />
                        </div>

                        <p className="mb-5 font-sans text-[1.12em] leading-[1.6]">
                          {parts[0]}
                          {parts[1] && (
                            <em className="mt-2.5 block whitespace-pre-wrap border-l-[3px] border-[var(--border)] pl-3.5 text-[0.92em] not-italic text-[var(--muted)]">
                              {parts.slice(1).join("\n")}
                            </em>
                          )}
                        </p>

                        <div>
                          {(optionOrders[quizOrder[quizIdx]] ?? []).map((k) => {
                            const answered = selectedOpt !== null;
                            const isCorrectOpt = k === q.a;
                            const isChosenWrong =
                              selectedOpt === k && k !== q.a;

                            let cls =
                              "border-[var(--border)] bg-[var(--surface)]";
                            if (answered && isCorrectOpt) {
                              cls = "border-[var(--accent)] bg-[var(--good)]";
                            } else if (answered && isChosenWrong) {
                              cls = "border-[var(--border)] bg-[var(--bad)]";
                            }

                            return (
                              <button
                                key={k}
                                type="button"
                                disabled={answered}
                                onClick={() => handleOptionClick(k, q)}
                                className={`mb-2.5 block w-full rounded-[10px] border px-4 py-3 text-left text-[15px] leading-snug transition-colors ${cls} ${
                                  !answered
                                    ? "hover:border-[var(--accent)]"
                                    : "cursor-default"
                                }`}
                              >
                                {q.opts[k]}
                              </button>
                            );
                          })}
                        </div>

                        {selectedOpt !== null && (
                          <div>
                            <div className="mt-4 px-0.5 text-sm leading-relaxed text-[var(--muted)]">
                              {q.exp}
                            </div>
                            <div className="mt-6 flex flex-wrap gap-2.5">
                              <button
                                type="button"
                                onClick={() => {
                                  setQuizIdx((i) => i + 1);
                                  setSelectedOpt(null);
                                }}
                                className="rounded-[10px] border border-[var(--accent)] bg-[var(--accent)] px-4.5 py-2.5 text-sm font-medium text-[var(--bg)]"
                              >
                                {quizIdx + 1 < quizOrder.length
                                  ? "Next"
                                  : "See results"}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })()
                ) : (
                  /* QUIZ RESULTS */
                  (() => {
                    const pct = Math.round(
                      (quizScore / quizOrder.length) * 100
                    );
                    const msg =
                      pct >= 80
                        ? "Strong. Move on."
                        : pct >= 60
                        ? "Decent. Review your answers below."
                        : "Worth another pass through these topics first.";
                    return (
                      <div>
                        <div className="mb-2.5 text-[12.5px] tracking-[0.04em] text-[var(--muted)]">
                          Quiz {currentQuizIndex + 1} complete
                        </div>
                        <div className="my-2 font-sans text-[46px] font-semibold leading-none">
                          {quizScore}/{quizOrder.length}
                        </div>
                        <p className="mt-2 font-sans text-[17px] leading-[1.7] text-[var(--muted)]">
                          {pct}% — {msg}
                        </p>

                        <div className="mt-7 flex flex-wrap gap-2.5">
                          <button
                            type="button"
                            onClick={restartQuiz}
                            className="rounded-[10px] border border-[var(--accent)] bg-[var(--accent)] px-4.5 py-2.5 text-sm font-medium text-[var(--bg)]"
                          >
                            Retake
                          </button>
                        </div>

                        {quizAnswers.length > 0 && (
                          <div className="mt-7">
                            <h2 className="py-2 text-lg font-semibold">Your answer review</h2>
                            {quizAnswers.map(({ question: wq, chosen }, idx) => (
                              <div
                                key={idx}
                                className="mb-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[14.5px] leading-relaxed"
                              >
                                <p className="mb-2 text-sm font-semibold text-[var(--accent)]">
                                  Question {idx + 1} · {chosen === wq.a ? "Correct" : "Incorrect"}
                                </p>
                                <p className="whitespace-pre-line font-semibold">{wq.q}</p>
                                <dl className="mt-3 space-y-2">
                                  <div className={`rounded-lg p-3 ${chosen === wq.a ? "bg-[var(--good)]" : "bg-[var(--bad)]"}`}>
                                    <dt className="text-xs font-semibold uppercase tracking-wide">Your choice</dt>
                                    <dd className="mt-1">{wq.opts[chosen]}</dd>
                                  </div>
                                  <div className="rounded-lg bg-[var(--good)] p-3">
                                    <dt className="text-xs font-semibold uppercase tracking-wide">Correct answer</dt>
                                    <dd className="mt-1">{wq.opts[wq.a]}</dd>
                                  </div>
                                </dl>
                                <p className="mt-3 text-[var(--muted)]">{wq.exp}</p>
                              </div>
                            ))}
                          </div>
                        )}

                        {renderNavFoot(
                          seq.findIndex(
                            (it) =>
                              it.k === "q" && it.id === currentQuizIndex
                          )
                        )}
                      </div>
                    );
                  })()
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
