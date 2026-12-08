import Link from "next/link";
import { BSSE_COURSES } from "@/data/courses";

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-5 pt-10 pb-28 sm:px-8 sm:pt-14">
      <header className="mb-9 sm:mb-11">
        <div className="inline-flex items-center gap-2 rounded-full border border-black/8 dark:border-white/10 bg-white/80 dark:bg-white/5 px-3.5 py-1 text-xs font-medium text-[#6E6E73] dark:text-[#A1A1A6] shadow-xs backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[#3F6B5B] dark:bg-[#8FBFA9]" />
          Virtual University · Semester #1
        </div>

        <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] sm:text-4xl">
          BS in Software Engineering
        </h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
          {BSSE_COURSES.length} courses this semester — {BSSE_COURSES.filter((course) => course.midterm.available).length} midterm guides ready. Select any
          course below to open its Midterm and Final term study guides.
        </p>
      </header>

      <section aria-label="Courses">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73] dark:text-[#8E8E93]">
            Courses ({BSSE_COURSES.length})
          </h2>
          <span className="text-xs text-[#6E6E73] dark:text-[#8E8E93]">
            Tap a course to continue
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BSSE_COURSES.map((course) => {
            const isFinal = course.phase === "Final";
            return (
              <Link
                key={course.id}
                href={`/courses/${course.id}`}
                className="group relative flex flex-col justify-between rounded-[24px] border border-black/[0.07] dark:border-white/[0.09] bg-white dark:bg-[#1C1C1E] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-black/15 dark:hover:border-white/20 hover:shadow-[0_12px_28px_rgba(0,0,0,0.07)] active:scale-[0.99]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center rounded-xl px-2.5 py-1 text-xs font-semibold tracking-wide text-white"
                      style={{ backgroundColor: course.accentColor }}
                    >
                      {course.code}
                    </span>

                    <div className="flex items-center gap-1.5">
                      {course.midterm.available && (
                        <span className="rounded-full bg-[#EEF3F0] dark:bg-[#2A3330] px-2.5 py-0.5 text-[11px] font-medium text-[#3F6B5B] dark:text-[#8FBFA9]">
                          Interactive
                        </span>
                      )}
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                          isFinal
                            ? "bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300"
                            : "bg-black/[0.05] dark:bg-white/[0.08] text-[#515154] dark:text-[#D1D1D6]"
                        }`}
                      >
                        {course.phase}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-4 text-[17px] font-semibold leading-snug tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] group-hover:text-[#3F6B5B] dark:group-hover:text-[#8FBFA9] transition-colors">
                    {course.title}
                  </h3>

                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6] line-clamp-3">
                    {course.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-black/[0.06] dark:border-white/[0.07] pt-3.5 text-xs">
                  <span className="font-medium text-[#6E6E73] dark:text-[#98989D]">
                    {course.midterm.available
                      ? `${course.midterm.topicsCount} Topics · ${course.midterm.quizzesCount} Quizzes`
                      : `${course.category} · ${course.semester}`}
                  </span>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/[0.04] dark:bg-white/[0.08] text-[#1D1D1F] dark:text-[#F5F5F7] transition-transform duration-200 group-hover:translate-x-0.5">
                    →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
