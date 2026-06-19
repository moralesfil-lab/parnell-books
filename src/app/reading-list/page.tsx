import type { Metadata } from "next";
import { getAllBooks } from "@/lib/books";
import { ReadingListClient } from "./reading-list-client";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Reading List",
  description:
    "Curated books on leadership, emergency management, and self-care from David Parnell.",
};

export default async function ReadingListPage() {
  const books = await getAllBooks();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="text-sm font-medium uppercase tracking-wide text-accent">Reading List</p>
      <h1 className="mt-2 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
        Books worth your time
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
        {books.length} books on leadership, emergency management, and self-care — each with
        David&apos;s note on why it&apos;s worth reading. React to your favorites and leave a
        comment on what you took from them.
      </p>

      <div className="mt-10">
        <ReadingListClient books={books} />
      </div>
    </div>
  );
}
