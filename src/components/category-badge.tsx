import { Category } from "@/lib/books";
import { cn } from "@/lib/utils";

const styles: Record<Category, string> = {
  Leadership: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  "Emergency Management": "bg-sky-500/15 text-sky-700 dark:text-sky-400",
  "Health & Welfare": "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
};

export function CategoryBadge({
  category,
  className,
}: {
  category: Category;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        styles[category],
        className
      )}
    >
      {category}
    </span>
  );
}
