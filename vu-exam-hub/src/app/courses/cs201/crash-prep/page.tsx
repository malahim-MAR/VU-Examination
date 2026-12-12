import Link from "next/link";
import { crashMcqs, crashPrograms, crashTraces } from "@/data/cs201-crash";

const card = "rounded-2xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#1C1C1E]";
const codeStyle = "my-4 overflow-x-auto rounded-xl bg-[#171C19] p-4 text-sm leading-6 text-[#E6F1EB]";
const revealStyle = "cursor-pointer font-semibold text-[#3F6B5B] dark:text-[#8FBFA9]";

export default function Cs201CrashPrepPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 pt-8 pb-32 text-[#1D1D1F] dark:text-[#F5F5F7] sm:px-8">
      <Link href="/courses/cs201" className={revealStyle}>← CS201</Link>
      <header className="my-7">
        <p className="text-xs font-semibold uppercase tracking-wide">CS201 · Exam-day preparation · 12 December 2026</p>
        <h1 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">2–3 hours. Focus on the essentials.</h1>
        <p className="mt-4 leading-7">Pehle arrays aur functions ke MCQs. Phir while-loop programs khud likho. Aakhir mein output dry-run karo — sirf answers parhna kaafi nahi.</p>
        <p className="mt-3 text-sm leading-6 text-[#6E6E73] dark:text-[#A1A1A6]">Your classmate reported mostly arrays/functions MCQs, a while-loop program, and two output questions. This plan prioritizes that report; your paper may differ. These are original practice questions, not confirmed exam questions.</p>
      </header>
      <nav aria-label="Crash preparation sections" className="mb-7 flex flex-wrap gap-2 text-sm">
        {[["plan", "Time plan"], ["rules", "Quick rules"], ["mcqs", "20 MCQs"], ["programs", "4 programs"], ["outputs", "6 output drills"], ["test", "Final self-test"]].map(([id, title]) => <a key={id} href={`#${id}`} className="rounded-full border border-black/15 px-4 py-2 hover:underline dark:border-white/20">{title}</a>)}
      </nav>

      <section id="plan" className={`${card} scroll-mt-6`}>
        <h2 className="text-2xl font-semibold">Your 120-minute plan</h2>
        <p className="mt-2 text-sm leading-6">Set a timer for each block. Stop at the time limit and move on. Attempt answers on paper before revealing them.</p>
        <ol className="mt-4 space-y-3 leading-7">
          <li><strong>0–10 min · Quick rules.</strong> Read the essentials below.</li>
          <li><strong>10–40 min · Arrays + functions.</strong> Attempt 20 MCQs. Choose A/B/C/D before revealing; note mistakes.</li>
          <li><strong>40–75 min · Write programs.</strong> Spend 10 minutes each on sum and factorial, then 15 on digit sum and array maximum.</li>
          <li><strong>75–100 min · Trace output.</strong> Solve six drills. Use columns for iteration, variables and output.</li>
          <li><strong>100–115 min · Closed-book self-test.</strong> One while-loop program and two output questions.</li>
          <li><strong>115–120 min · Repair mistakes.</strong> Review wrong answers and the final checklist.</li>
        </ol>
        <details className="mt-5 rounded-xl bg-[#EEF3F0] p-4 dark:bg-[#2A3330]">
          <summary className="cursor-pointer font-semibold">Have 3 hours? Add these 60 minutes</summary>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
            <li><strong>120–140:</strong> Rewrite your weakest two programs from memory. Change the inputs and verify by hand.</li>
            <li><strong>140–160:</strong> Review <Link className="underline" href="/courses/cs201/revision#topic-14">pointers (lectures 14–16)</Link> and <Link className="underline" href="/courses/cs201/revision#topic-17">strings/files (17–18)</Link>: &amp;, *, pointer movement, null terminators, strlen, strcmp, and successful-read loops.</li>
            <li><strong>160–175:</strong> Redo wrong MCQs and output drills with solutions closed.</li>
            <li><strong>175–180:</strong> Review the checklist and prepare to leave for the exam.</li>
          </ul>
        </details>
      </section>

      <section id="rules" className="mt-10 scroll-mt-6">
        <h2 className="mb-4 text-2xl font-semibold">10-minute essentials</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <article className={card}><h3 className="font-semibold">Arrays · lectures 11–13</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6">
            <li>int a[5]: valid indices 0–4. a[5] is out of bounds.</li>
            <li>int a[5] = &#123;2, 4&#125; gives 2, 4, 0, 0, 0. Uninitialized local arrays are not guaranteed zeros.</li>
            <li>Traverse with i &lt; n. Initialize maximum from a[0] when n &gt; 0.</li>
            <li>int a[2][3] has six elements. Last element: a[1][2].</li>
            <li>Non-const array parameters can modify caller elements. Pass the length separately.</li>
            <li>Linear search checks one by one; binary search needs sorted data; bubble sort compares adjacent elements.</li>
            <li>A C-style string needs a null terminator: char s[] = &quot;Ali&quot; has four elements.</li>
          </ul></article>
          <article className={card}><h3 className="font-semibold">Functions · lectures 9–10</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6">
            <li>Prototype: int square(int); Definition has a body. Call: square(4).</li>
            <li>Arguments are supplied at the call; parameters receive them.</li>
            <li>int x parameter = copy; int &amp;x parameter = original variable.</li>
            <li>return ends this function call. A returned value is not automatically printed.</li>
            <li>void means no returned value, not necessarily no parameters.</li>
            <li>A local variable belongs to its scope. Trace caller variables separately from value parameters.</li>
          </ul></article>
        </div>
        <article className={`${card} mt-4`}><h3 className="font-semibold">Loops + output · lectures 3–8</h3>
          <pre className={codeStyle}><code>{`int i = 1;             // initialize
while (i <= n) {        // test before body
    // required work
    ++i;               // update toward termination
}`}</code></pre>
          <p className="text-sm leading-7">while may run zero times; do-while runs at least once. Sum starts at 0; product starts at 1. = assigns, == compares. 17 / 5 is 3; 17 % 5 is 2. In simple assignments, x++ uses the old value; ++x uses the incremented value. break exits the nearest loop; continue skips the rest of this iteration. In while, ensure continue cannot skip the needed update. A stray semicolon after while(condition) creates an empty loop body.</p>
        </article>
      </section>

      <section id="mcqs" className="mt-10 scroll-mt-6">
        <h2 className="text-2xl font-semibold">20 focused MCQs · 30 minutes</h2>
        <p className="mt-2 mb-4 text-sm">Choose first, reveal second. 1–10: arrays. 11–18: functions. 19–20: loop and arithmetic traps.</p>
        <div className="space-y-4">{crashMcqs.map((q, i) => <article key={q.q} className={card}>
          <h3 className="font-semibold">{i + 1}. {q.q}</h3>
          <ol className="mt-3 grid gap-2 text-sm sm:grid-cols-2">{q.opts.map((o, j) => <li key={o}><strong>{"ABCD"[j]}.</strong> {o}</li>)}</ol>
          <details className="mt-4 border-t border-black/10 pt-3 dark:border-white/10"><summary className={revealStyle}>Reveal answer & explanation</summary><p className="mt-3 text-sm leading-6"><strong>{"ABCD"[q.a]}. {q.opts[q.a]}</strong> — {q.why}</p></details>
        </article>)}</div>
      </section>

      <section id="programs" className="mt-10 scroll-mt-6">
        <h2 className="text-2xl font-semibold">Write a while-loop program · 35 minutes</h2>
        <p className="mt-2 mb-4 leading-7">Khud likho, phir compare karo. Each solution is a complete C++ program.</p>
        <div className="space-y-4">{crashPrograms.map(p => <article key={p.title} className={card}>
          <h3 className="text-lg font-semibold">{p.title}</h3><p className="mt-2 leading-6">{p.task}</p>
          <details className="mt-4"><summary className={revealStyle}>Show model program & checks</summary><pre className={codeStyle}><code>{p.code}</code></pre><p className="text-sm leading-6">{p.check}</p><p className="mt-2 text-sm font-medium leading-6">Remember: {p.tip}</p></details>
        </article>)}</div>
      </section>

      <section id="outputs" className="mt-10 scroll-mt-6">
        <h2 className="text-2xl font-semibold">Output tracing · 25 minutes</h2>
        <p className="mt-2 mb-4 leading-7">Write each printed value in order. Track the last failed condition too. Snippets assume iostream and using namespace std; statements go inside main unless labeled otherwise. Answers omit trailing spaces.</p>
        <div className="space-y-4">{crashTraces.map((t, i) => <article key={t.title} className={card}>
          <h3 className="font-semibold">{i + 1}. {t.title}</h3><pre className={codeStyle}><code>{t.code}</code></pre>
          <details><summary className={revealStyle}>Reveal output & dry run</summary><pre className={codeStyle}><code>{t.output}</code></pre><p className="text-sm leading-7">{t.explanation}</p></details>
        </article>)}</div>
      </section>

      <section id="test" className={`${card} mt-10 scroll-mt-6`}>
        <h2 className="text-2xl font-semibold">15-minute closed-book self-test</h2>
        <p className="mt-2 text-sm leading-6">One program + two outputs, based on the reported format. This is not an official marks scheme.</p>
        <h3 className="mt-5 font-semibold">1 · Program · 7 minutes</h3>
        <p className="mt-2">Read n (1–100), then print its multiplication table from 1 to 10 using while, one product per line.</p>
        <h3 className="mt-5 font-semibold">2 · Output · 4 minutes</h3>
        <pre className={codeStyle}><code>{`int a[] = {3, 1, 4};
int i = 0, s = 0;
while (i < 3) {
    s += a[i];
    cout << s << " ";
    ++i;
}`}</code></pre>
        <h3 className="mt-5 font-semibold">3 · Output · 4 minutes</h3>
        <pre className={codeStyle}><code>{`int add(int x, int &y) {
    ++x;
    y += 2;
    return x + y;
}
// Inside main:
int a = 2, b = 3;
int c = add(a, b);
cout << a << " " << b << " " << c;`}</code></pre>
        <details className="mt-4"><summary className={revealStyle}>Finished? Check all three answers</summary>
          <pre className={codeStyle}><code>{`#include <iostream>
using namespace std;
int main() {
    int n;
    cin >> n; // assume 1 <= n <= 100
    int i = 1;
    while (i <= 10) {
        cout << n * i << "\\n";
        ++i;
    }
    return 0;
}`}</code></pre>
          <p className="leading-7"><strong>2:</strong> 3 4 8 — successive sums are 3, 3+1, 4+4.</p>
          <p className="mt-2 leading-7"><strong>3:</strong> 2 5 8 — local x becomes 3, b becomes 5 through y, and the return value is 8; a stays 2.</p>
          <p className="mt-3 text-sm leading-6">If the program is wrong, rewrite initialization → condition → body → update. If an output is wrong, trace each assignment on its own line.</p>
        </details>
      </section>
      <section className={`${card} mt-8`}>
        <h2 className="text-xl font-semibold">Last 5 minutes: checklist</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
          <li>Array bounds: 0 to n − 1. Check &lt; versus &lt;=.</li>
          <li>Initialize accumulators and counters; include the loop update.</li>
          <li>Programs need headers, main, input, processing, output, braces and semicolons.</li>
          <li>Distinguish copy/reference and returned/printed values.</li>
          <li>Record each cout when it runs, not just final variable values.</li>
        </ul>
        <Link href="/courses/cs201/revision" className="mt-5 inline-block text-sm underline">Open the full 18-lecture revision guide →</Link>
      </section>
    </main>
  );
}
