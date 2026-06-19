import Link from "next/link";
import { Book } from "@/lib/books";
import { BookCover } from "@/components/book-cover";
import { CategoryBadge } from "@/components/category-badge";

export function BookCard({ book }: { book: Book }) {
  return (
    <Link
      href={`/reading-list/${book.slug}`}
      className="group flex flex-col gap-3 rounded-xl p-2 transition-colors hover:bg-secondary/60"
    >
      <BookCover
        title={book.title}
        author={book.author}
        category={book.categories[0]}
        className="transition-transform duration-300 group-hover:-translate-y-1"
      />
      <div className="space-y-1.5 px-1">
        <div className="flex flex-wrap gap-1.5">
          {book.categories.map((c) => (
            <CategoryBadge key={c} category={c} />
          ))}
        </div>
        <h3 className="font-heading text-sm font-medium leading-snug line-clamp-2">
          {book.title}
        </h3>
        <p className="text-xs text-muted-foreground line-clamp-1">{book.author}</p>
      </div>
    </Link>
  );
}
