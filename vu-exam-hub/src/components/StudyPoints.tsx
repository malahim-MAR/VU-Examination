"use client";

import { useState } from "react";

export interface StudyPoint {
  heading: string;
  text: string;
}

export function StudyPoints({
  points,
  topicId,
}: {
  points: StudyPoint[];
  topicId: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3" style={{ fontSize: "var(--fs)" }}>
      {points.map((point, index) => {
        const isOpen = openIndex === index;
        const triggerId = `${topicId}-point-${index}-trigger`;
        const panelId = `${topicId}-point-${index}-panel`;

        return (
          <section
            key={panelId}
            className={`overflow-hidden rounded-xl border ${
              isOpen
                ? "border-[var(--accent)] bg-[var(--surface)]"
                : "border-[var(--border)] bg-[var(--surface)]"
            }`}
          >
            <h2>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-start gap-3 px-4 py-4 text-left font-semibold leading-[1.45] transition-colors hover:bg-[var(--soft)] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[var(--accent)] sm:px-5"
              >
                <span aria-hidden="true" className="mt-0.5 text-[0.75em] font-medium tabular-nums text-[var(--accent)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1">{point.heading}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  className={`mt-1 h-5 w-5 shrink-0 text-[var(--accent)] transition-transform motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </h2>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="border-t border-[var(--border)] px-4 pt-4 pb-5 sm:px-5"
            >
              <p className="max-w-[65ch] leading-[1.75] font-normal [overflow-wrap:anywhere]">
                {point.text}
              </p>
            </div>
          </section>
        );
      })}
    </div>
  );
}
