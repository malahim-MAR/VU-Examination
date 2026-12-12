import Link from "next/link";
import { Cs201CrashBanner } from "@/components/Cs201CrashBanner";
import { notFound } from "next/navigation";
import { BSSE_COURSES, getCourseById } from "@/data/courses";

export function generateStaticParams() {
  return BSSE_COURSES.map((course) => ({ courseId: course.id }));
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  const course = getCourseById(courseId);

  if (!course) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-5 pt-8 pb-28 sm:px-8 sm:pt-12">
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-black/8 dark:border-white/10 bg-white/80 dark:bg-white/5 px-3.5 py-1.5 text-xs font-medium text-[#515154] dark:text-[#D1D1D6] hover:text-[#1D1D1F] dark:hover:text-white transition-colors"
        >
          <span>←</span>
          <span>BS in Software Engineering</span>
        </Link>
      </div>

      <header className="mb-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className="inline-flex items-center rounded-xl px-3 py-1 text-xs font-semibold tracking-wide text-white"
            style={{ backgroundColor: course.accentColor }}
          >
            {course.code}
          </span>
          <span className="text-xs font-medium text-[#6E6E73] dark:text-[#A1A1A6]">
            {course.semester} · {course.category}
          </span>
        </div>

        <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] sm:text-4xl">
          {course.title}
        </h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
          {course.description}
        </p>
      </header>

      {course.id === "cs201" && <Cs201CrashBanner />}
      {course.id === "cs201" && (
        <Link href="/courses/cs201/revision" className="mb-6 block rounded-2xl border border-[#3F6B5B]/20 bg-[#EEF3F0] p-5 text-[#3F6B5B] dark:bg-[#2A3330] dark:text-[#8FBFA9] hover:underline">
          <h2 className="font-semibold">Questions & answers →</h2>
          <p className="mt-1 text-sm">7 questions per topic · 18 topics · 126 answers with worked syntax and outputs</p>
        </Link>
      )}

      <section aria-label="Exam Terms" className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Midterm Card */}
        <Link
          href={`/courses/${course.id}/midterm`}
          className="group flex flex-col justify-between rounded-[26px] border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-[#1C1C1E] p-6 shadow-[0_4px_20px_rgba(0,0,0,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3F6B5B]/40 dark:hover:border-[#8FBFA9]/40 hover:shadow-[0_14px_32px_rgba(0,0,0,0.08)]"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF3F0] dark:bg-[#2A3330] px-3 py-1 text-xs font-semibold text-[#3F6B5B] dark:text-[#8FBFA9]">
                Midterm
              </span>
              <span className="text-xs font-medium text-[#6E6E73] dark:text-[#98989D]">
                {course.midterm.available ? "Ready to study" : "Coming soon"}
              </span>
            </div>

            <h2 className="mt-5 font-serif text-2xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
              Midterm Examination
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
              {course.midterm.subtitle}
            </p>

            {course.midterm.available && (
              <div className="mt-5 grid grid-cols-3 gap-2">
                <div className="rounded-2xl bg-[#FAF8F4] dark:bg-[#252726] p-3 text-center">
                  <div className="font-serif text-lg font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {course.midterm.topicsCount}
                  </div>
                  <div className="text-[11px] text-[#6E6E73] dark:text-[#98989D]">
                    Topics
                  </div>
                </div>
                <div className="rounded-2xl bg-[#FAF8F4] dark:bg-[#252726] p-3 text-center">
                  <div className="font-serif text-lg font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {course.midterm.quizzesCount}
                  </div>
                  <div className="text-[11px] text-[#6E6E73] dark:text-[#98989D]">
                    Quizzes
                  </div>
                </div>
                <div className="rounded-2xl bg-[#FAF8F4] dark:bg-[#252726] p-3 text-center">
                  <div className="font-serif text-lg font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {course.midterm.mcqsCount}
                  </div>
                  <div className="text-[11px] text-[#6E6E73] dark:text-[#98989D]">
                    MCQs
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-black/[0.06] dark:border-white/[0.07] pt-4 text-sm font-medium text-[#3F6B5B] dark:text-[#8FBFA9]">
            <span>{course.midterm.available ? "Open Midterm Study Guide" : "View Midterm Status"}</span>
            <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </div>
        </Link>

        {/* Final Card */}
        <Link
          href={`/courses/${course.id}/final`}
          className="group flex flex-col justify-between rounded-[26px] border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-[#1C1C1E] p-6 shadow-[0_4px_20px_rgba(0,0,0,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-black/20 dark:hover:border-white/25 hover:shadow-[0_14px_32px_rgba(0,0,0,0.08)]"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 dark:bg-rose-950/50 px-3 py-1 text-xs font-semibold text-rose-700 dark:text-rose-300">
                Final
              </span>
              <span className="text-xs font-medium text-[#6E6E73] dark:text-[#98989D]">
                {course.final.available ? "Ready to study" : "Upcoming"}
              </span>
            </div>

            <h2 className="mt-5 font-serif text-2xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
              Final Examination
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
              {course.final.subtitle}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-black/[0.06] dark:border-white/[0.07] pt-4 text-sm font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
            <span>{course.final.available ? "Open Final Study Guide" : "View Final Term Info"}</span>
            <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </div>
        </Link>
      </section>
    </main>
  );
}
