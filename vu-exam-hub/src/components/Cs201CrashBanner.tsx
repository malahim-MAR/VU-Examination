import Link from "next/link";

export function Cs201CrashBanner() {
  return (
    <Link href="/courses/cs201/crash-prep" className="my-5 block rounded-2xl border border-[#3F6B5B]/30 bg-[#EEF3F0] p-5 text-[#284C3F] dark:bg-[#2A3330] dark:text-[#B5DCCB] hover:underline">
      <span className="text-xs font-semibold uppercase tracking-wide">Exam-day priority</span>
      <h2 className="mt-2 text-xl font-semibold">Only 2–3 hours? Start here →</h2>
      <p className="mt-2 text-sm leading-relaxed">Arrays & functions MCQs · while-loop programs · output tracing. A 120-minute plan, plus an optional extra hour.</p>
    </Link>
  );
}
