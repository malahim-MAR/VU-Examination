import Link from "next/link";
import guide from "@/data/eng101-midterm.json";
import extraQuestions from "@/data/eng101-extra-practice.json";
import { PracticeLessons } from "./practice-lessons";

export const metadata = { title: "ENG101 · 200 practice MCQs | VU Exam Hub" };

export default function PracticePage() {
  const questions = [...guide.quizzes.flatMap((quiz) => quiz.qs), ...extraQuestions];
  const lessons = guide.study.chapters.flatMap((chapter) =>
    chapter.topics.map((topic) => ({
      title: topic.title,
      questions: questions.filter((item) => item.lesson === topic.num),
    }))
  );

  return (
    <main className="min-h-screen bg-[#e9e6dc] text-[#353b34] dark:bg-[#202522] dark:text-[#e0e3d9]">
      <div className="mx-auto max-w-3xl px-5 pt-8 pb-28 sm:px-8">
      <Link href="/courses/eng101/midterm" className="text-sm underline">← ENG101 midterm</Link>
      <h1 className="mt-6 font-serif text-4xl font-semibold">ENG101 practice questions</h1>
      <p className="mt-2 mb-6">200 MCQs · 20 lessons · 10 questions per lesson</p>
      <PracticeLessons lessons={lessons} />
      </div>
    </main>
  );
}
