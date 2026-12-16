import type { MidtermBundle } from "@/components/MidtermStudyClient";
import cs101 from "./cs101-midterm.json";
import cs201 from "./cs201-midterm.json";
import eng101 from "./eng101-midterm.json";
import mth202 from "./mth202-midterm.json";

export const midtermBundles: Record<string, MidtermBundle> = { cs101, cs201, eng101, mth202 };
