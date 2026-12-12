import Link from "next/link";
import { Cs201CrashBanner } from "@/components/Cs201CrashBanner";
import { notFound } from "next/navigation";
import cs201Data from "@/data/cs201-midterm.json";
import { cs201Revision } from "@/data/cs201-revision";

export function generateStaticParams() {
  return [{ courseId: "cs201" }];
}

export default async function RevisionPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = await params;
  if (courseId !== "cs201") notFound();
  const topics = cs201Data.study.chapters.flatMap((chapter) => chapter.topics);
  const questionCount = cs201Revision.reduce((total, questions) => total + questions.length, 0);

  return (
    <main id="top" className="mx-auto max-w-4xl px-5 pt-8 pb-32 text-[#1D1D1F] dark:text-[#F5F5F7] sm:px-8">
      <Link href="/courses/cs201/midterm" className="text-sm font-medium text-[#3F6B5B] dark:text-[#8FBFA9] hover:underline">← CS201 Midterm Study Guide</Link>
      <Cs201CrashBanner />
      <header className="my-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#6E6E73] dark:text-[#A1A1A6]">CS201 · Lectures 01–18</p>
        <h1 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">Questions & answers</h1>
        <p className="mt-3 leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">Seven questions per topic · {questionCount} questions total, including 36 extra worked questions. Read the short answer, then practise writing the syntax without looking. These are original practice questions, not predictions of the actual paper.</p>
        <p className="mt-3 text-sm leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">Code uses standard C++. For fragments, include &lt;iostream&gt; and place statements inside int main(); function definitions belong outside main. Extra required headers are noted in each answer. Full programs include their headers. Lecture 1 includes explicitly labelled pseudocode.</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {cs201Data.quizzes.map((quiz, index) => <Link key={quiz.from} href={`/courses/cs201/midterm#r${index + 1}`} className="rounded-lg border border-[#3F6B5B]/30 px-3 py-2 text-sm text-[#3F6B5B] dark:text-[#8FBFA9]">Quiz {index + 1} summary · {quiz.from}–{quiz.to}</Link>)}
        </div>
      </header>

      <nav aria-label="Jump to a revision topic" className="mb-10 rounded-2xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#1C1C1E]">
        <h2 className="mb-3 font-semibold">Choose a topic</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {topics.map((topic) => (
            <a key={topic.id} href={`#topic-${topic.num}`} className="rounded-lg px-3 py-2 text-sm text-[#3F6B5B] hover:bg-black/5 focus-visible:outline-2 dark:text-[#8FBFA9] dark:hover:bg-white/5">{topic.title}</a>
          ))}
        </div>
      </nav>

      <div className="space-y-12">
        {topics.map((topic, topicIndex) => (
          <section key={topic.id} id={`topic-${topic.num}`} aria-labelledby={`heading-${topic.num}`} className="scroll-mt-6">
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
              <h2 id={`heading-${topic.num}`} className="font-serif text-2xl font-semibold">{topic.title}</h2>
              <Link href={`/courses/cs201/midterm#t${topic.num}`} className="text-sm text-[#3F6B5B] hover:underline dark:text-[#8FBFA9]">Read lesson →</Link>
            </div>
            <div className="space-y-4">
              {cs201Revision[topicIndex].map((item, index) => (
                <article key={item.question} className="overflow-hidden rounded-2xl border border-black/10 bg-white dark:border-white/10 dark:bg-[#1C1C1E]">
                  <h3 className="whitespace-pre-wrap break-words px-5 py-4 text-base font-semibold leading-relaxed">Q{index + 1}. {item.question}</h3>
                  <p className="border-t border-black/5 bg-[#EEF3F0]/50 px-5 py-4 text-base leading-7 dark:border-white/5 dark:bg-[#2A3330]/40"><span className="font-semibold text-[#3F6B5B] dark:text-[#8FBFA9]">Answer: </span>{item.answer}</p>
                  {item.code && <pre className="mx-5 mb-4 overflow-x-auto rounded-lg bg-[#F5F5F7] p-4 text-sm leading-6 dark:bg-[#141416]"><code>{item.code}</code></pre>}
                  {item.output && <p className="whitespace-pre-wrap px-5 pb-4 text-sm leading-relaxed"><strong>Expected result: </strong>{item.output}</p>}
                </article>
              ))}
            </div>
            <a href="#top" className="mt-4 inline-block text-sm text-[#6E6E73] hover:underline dark:text-[#A1A1A6]">Back to topics ↑</a>
          </section>
        ))}
      </div>
    </main>
  );
}
