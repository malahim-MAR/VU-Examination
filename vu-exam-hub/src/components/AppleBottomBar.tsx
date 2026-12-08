"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItem {
  label: string;
  href: string;
  match: (pathname: string) => boolean;
  icon: (active: boolean) => React.ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  {
    label: "Courses",
    href: "/",
    match: (p) => p === "/",
    icon: (active) => (
      <svg
        className="w-[22px] h-[22px]"
        viewBox="0 0 24 24"
        fill={active ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={active ? 1.8 : 1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V9.5Z" />
      </svg>
    ),
  },
  {
    label: "CS101",
    href: "/courses/cs101",
    match: (p) => p === "/courses/cs101" || (p.startsWith("/courses/") && !p.endsWith("/midterm")),
    icon: (active) => (
      <svg
        className="w-[22px] h-[22px]"
        viewBox="0 0 24 24"
        fill={active ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="4" width="18" height="14" rx="2.5" />
        <path d="M8 21h8M12 18v3" />
      </svg>
    ),
  },
  {
    label: "Midterm",
    href: "/courses/cs101/midterm",
    match: (p) => p.endsWith("/midterm"),
    icon: (active) => (
      <svg
        className="w-[22px] h-[22px]"
        viewBox="0 0 24 24"
        fill={active ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
      </svg>
    ),
  },
  {
    label: "Progress",
    href: "/progress",
    match: (p) => p === "/progress",
    icon: (active) => (
      <svg
        className="w-[22px] h-[22px]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={active ? 2.1 : 1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 20V10M12 20V4M6 20v-6" />
      </svg>
    ),
  },
];

export function AppleBottomBar() {
  const pathname = usePathname();
  const courseId = pathname.match(/^\/courses\/([^/]+)/)?.[1] ?? "cs201";
  const navItems = NAV_ITEMS.map((item) => {
    if (item.label === "CS101") return { ...item, label: courseId.toUpperCase(), href: `/courses/${courseId}` };
    if (item.label === "Midterm") return { ...item, href: `/courses/${courseId}/midterm` };
    return item;
  });

  return (
    <nav
      aria-label="Primary bottom navigation"
      className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[min(92vw,420px)] pb-[env(safe-area-inset-bottom,0px)]"
    >
      <div className="flex items-center justify-around rounded-[26px] border border-black/10 dark:border-white/12 bg-white/75 dark:bg-[#1C1C1E]/80 backdrop-blur-2xl px-2 py-1.5 shadow-[0_10px_34px_rgba(0,0,0,0.12)]">
        {navItems.map((item) => {
          const active = item.match(pathname);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`group flex flex-1 flex-col items-center justify-center gap-0.5 rounded-[20px] py-1.5 px-2 text-[11px] font-medium transition-all duration-200 ${
                active
                  ? "bg-black/[0.06] dark:bg-white/[0.12] text-[#3F6B5B] dark:text-[#8FBFA9]"
                  : "text-[#6E6E73] dark:text-[#98989D] hover:text-[#1D1D1F] dark:hover:text-white"
              }`}
            >
              <span className="transition-transform duration-200 group-active:scale-90">
                {item.icon(active)}
              </span>
              <span className="tracking-[-0.01em]">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
