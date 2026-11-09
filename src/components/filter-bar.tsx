import Link from "next/link";
import type { Category } from "@/lib/types";
import { CATEGORIES, CATEGORY_LABELS } from "@/lib/types";

interface FilterBarProps {
  basePath: string;
  activeCategory: Category | "all";
  activeStatus: "all" | "available";
  showStatusFilter?: boolean;
}

function href(
  basePath: string,
  category: Category | "all",
  status: "all" | "available",
): string {
  const params = new URLSearchParams();
  if (category !== "all") params.set("category", category);
  if (status === "available") params.set("status", "available");
  const query = params.toString();
  return query ? `${basePath}?${query}` : basePath;
}

const chipBase =
  "border px-3 py-1.5 text-[0.7rem] uppercase tracking-[0.14em] transition-colors";
const chipOn = "border-ink bg-ink text-paper";
const chipOff = "border-line text-ink-soft hover:border-ink hover:text-ink";

export function FilterBar({
  basePath,
  activeCategory,
  activeStatus,
  showStatusFilter = true,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Link
        href={href(basePath, "all", activeStatus)}
        className={`${chipBase} ${activeCategory === "all" ? chipOn : chipOff}`}
        aria-current={activeCategory === "all" ? "page" : undefined}
      >
        All
      </Link>
      {CATEGORIES.map((category) => (
        <Link
          key={category}
          href={href(basePath, category, activeStatus)}
          className={`${chipBase} ${
            activeCategory === category ? chipOn : chipOff
          }`}
          aria-current={activeCategory === category ? "page" : undefined}
        >
          {CATEGORY_LABELS[category]}
        </Link>
      ))}

      {showStatusFilter ? (
        <>
          <span aria-hidden="true" className="mx-1 h-4 w-px bg-line" />
          <Link
            href={href(basePath, activeCategory, "all")}
            className={`${chipBase} ${activeStatus === "all" ? chipOn : chipOff}`}
          >
            Incl. sold
          </Link>
          <Link
            href={href(basePath, activeCategory, "available")}
            className={`${chipBase} ${
              activeStatus === "available" ? chipOn : chipOff
            }`}
          >
            Available
          </Link>
        </>
      ) : null}
    </div>
  );
}
