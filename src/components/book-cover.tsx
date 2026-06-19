import { Category } from "@/lib/books";
import { cn } from "@/lib/utils";

const categoryStyles: Record<Category, string> = {
  Leadership: "from-amber-500/25 via-amber-500/5 to-transparent",
  "Emergency Management": "from-sky-500/25 via-sky-500/5 to-transparent",
  "Health & Welfare": "from-emerald-500/25 via-emerald-500/5 to-transparent",
};

export function BookCover({
  title,
  author,
  category,
  className,
}: {
  title: string;
  author: string;
  category: Category;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-lg border border-border/60 bg-gradient-to-br p-4 shadow-sm",
        categoryStyles[category],
        className
      )}
    >
      <div className="h-1 w-8 rounded-full bg-accent" />
      <div className="space-y-2">
        <p className="font-heading text-base leading-tight font-medium line-clamp-5">
          {title}
        </p>
        <p className="text-xs text-muted-foreground line-clamp-2">{author}</p>
      </div>
    </div>
  );
}
