import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getAllBooks, getBookBySlug } from "@/lib/books";
import { bookshopUrl, amazonUrl } from "@/lib/book-links";
import { BookCover } from "@/components/book-cover";
import { CategoryBadge } from "@/components/category-badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ReactionButton } from "@/components/reaction-button";
import { CommentsSection } from "@/components/comments-section";

export const revalidate = 300;

export async function generateStaticParams() {
  const books = await getAllBooks().catch(() => []);
  return books.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const book = await getBookBySlug(slug);
  if (!book) return {};
  return {
    title: `${book.title} — David Parnell's Reading List`,
    description: book.blurb,
  };
}

export default async function BookPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const book = await getBookBySlug(slug);
  if (!book) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <Link
        href="/reading-list"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" /> Back to reading list
      </Link>

      <div className="mt-6 grid gap-8 sm:grid-cols-[200px_1fr]">
        <BookCover title={book.title} author={book.author} category={book.categories[0]} />

        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {book.categories.map((c) => (
              <CategoryBadge key={c} category={c} />
            ))}
          </div>
          <h1 className="font-heading text-3xl font-semibold leading-tight sm:text-4xl">
            {book.title}
          </h1>
          <p className="text-muted-foreground">{book.author}</p>
          <p className="text-base leading-relaxed">
            <span className="font-medium">Why David recommends it: </span>
            {book.blurb}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <ReactionButton slug={book.slug} />
            <Button
              variant="ghost"
              render={
                <a href={bookshopUrl(book.title, book.author)} target="_blank" rel="noopener noreferrer" />
              }
            >
              Find on Bookshop.org <ArrowUpRight className="ml-1 size-3.5" />
            </Button>
            <Button
              variant="ghost"
              render={
                <a href={amazonUrl(book.title, book.author)} target="_blank" rel="noopener noreferrer" />
              }
            >
              Find on Amazon <ArrowUpRight className="ml-1 size-3.5" />
            </Button>
          </div>
        </div>
      </div>

      <Separator className="my-10" />

      <section>
        <h2 className="font-heading text-xl font-semibold">Discussion</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Share what you took from this one, or how it applies to your work.
        </p>
        <div className="mt-6">
          <CommentsSection slug={book.slug} />
        </div>
      </section>
    </div>
  );
}
