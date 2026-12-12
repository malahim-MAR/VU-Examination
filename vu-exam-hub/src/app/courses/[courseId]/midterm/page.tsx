import Link from "next/link";
import { notFound } from "next/navigation";
import { BSSE_COURSES, getCourseById } from "@/data/courses";
import cs101Data from "@/data/cs101-midterm.json";
import cs201Data from "@/data/cs201-midterm.json";
import eng101Data from "@/data/eng101-midterm.json";
import {
  MidtermBundle,
  MidtermStudyClient,
} from "@/components/MidtermStudyClient";

export function generateStaticParams() {
  return BSSE_COURSES.map((course) => ({ courseId: course.id }));
}

export default async function CourseMidtermPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  const course = getCourseById(courseId);

  if (!course) {
    notFound();
  }

  if (course.id === "cs101" || course.id === "cs201" || course.id === "eng101") {
    return (
      <MidtermStudyClient
        key={course.id}
        data={(course.id === "eng101" ? eng101Data : course.id === "cs201" ? cs201Data : cs101Data) as MidtermBundle}
        courseId={course.id}
        courseCode={course.code}
      />
    );
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-5 pt-10 pb-28 sm:px-8 sm:pt-14">
      <Link
        href={`/courses/${course.id}`}
        className="inline-flex items-center gap-1.5 rounded-full border border-black/8 dark:border-white/10 bg-white/80 dark:bg-white/5 px-3.5 py-1.5 text-xs font-medium text-[#515154] dark:text-[#D1D1D6] hover:text-[#1D1D1F] dark:hover:text-white transition-colors"
      >
        <span>←</span>
        <span>{course.code} · {course.title}</span>
      </Link>

      <div className="mt-8 rounded-[28px] border border-black/[0.07] dark:border-white/[0.09] bg-white dark:bg-[#1C1C1E] p-7 sm:p-9 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
        <span className="inline-flex items-center rounded-full bg-[#EEF3F0] dark:bg-[#2A3330] px-3 py-1 text-xs font-semibold text-[#3F6B5B] dark:text-[#8FBFA9]">
          Midterm
        </span>
        <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
          {course.code} Midterm Study Guide
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
          {course.midterm.subtitle}
        </p>
        <p className="mt-4 text-sm text-[#6E6E73] dark:text-[#98989D]">
          Study summaries and interactive quizzes for {course.code} have not been
          added yet. CS101 (Introduction to Computing) is ready to study right now.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/courses/cs101/midterm"
            className="rounded-xl bg-[#3F6B5B] px-5 py-2.5 text-sm font-medium text-white hover:opacity-95 transition-opacity"
          >
            Study CS101 Midterm
          </Link>
          <Link
            href={`/courses/${course.id}`}
            className="rounded-xl border border-black/10 dark:border-white/15 px-5 py-2.5 text-sm font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.03] dark:hover:bg-white/[0.05] transition-colors"
          >
            Back to {course.code}
          </Link>
        </div>
      </div>
    </main>
  );
}
