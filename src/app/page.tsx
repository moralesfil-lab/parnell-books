import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, ShieldCheck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookCard } from "@/components/book-card";
import { getAllBooks, getFeaturedBook, categories } from "@/lib/books";

export const revalidate = 300;

export default async function Home() {
  const books = await getAllBooks();
  const featured = (await getFeaturedBook()) ?? books[0];
  const picks = books.slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_var(--accent)/12%,_transparent_60%)]" />
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Image
                src="/david-parnell.jpg"
                alt="David Parnell"
                width={44}
                height={44}
                className="size-11 rounded-full border border-border/60 object-cover"
                priority
              />
              <span className="inline-flex items-center rounded-full border border-border/60 bg-secondary/60 px-3 py-1 text-xs font-medium text-muted-foreground">
                Retired FBI Special Agent &middot; Crisis &amp; Business Continuity, Roblox
              </span>
            </div>
            <h1 className="font-heading text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Books on leadership, crisis, and resilience —
              <span className="text-accent"> worth your time.</span>
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground">
              David Parnell spent two decades as an FBI Special Agent and now leads crisis
              management at Roblox. These are the books he actually recommends to colleagues —
              on leadership, emergency management, and staying well while doing hard work.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" render={<Link href="/reading-list" />}>
                Browse the reading list <ArrowRight className="ml-1 size-4" />
              </Button>
              <Button size="lg" variant="outline" render={<Link href="/about" />}>
                About David
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {picks.map((book) => (
              <BookCard key={book.slug} book={book} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats / categories */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="flex items-start gap-3 rounded-xl border border-border/60 p-5">
            <Users className="mt-0.5 size-5 text-accent" />
            <div>
              <p className="font-heading text-2xl font-semibold">{books.length}</p>
              <p className="text-sm text-muted-foreground">books recommended</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-xl border border-border/60 p-5">
            <ShieldCheck className="mt-0.5 size-5 text-accent" />
            <div>
              <p className="font-heading text-2xl font-semibold">20+ years</p>
              <p className="text-sm text-muted-foreground">in crisis &amp; emergency management</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-xl border border-border/60 p-5">
            <BookOpen className="mt-0.5 size-5 text-accent" />
            <div>
              <p className="font-heading text-2xl font-semibold">{categories.length}</p>
              <p className="text-sm text-muted-foreground">curated categories</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured book */}
      {featured && (
        <section className="border-t border-border/60 bg-secondary/30">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_2fr] lg:items-center">
            <div className="mx-auto w-40 sm:w-48 lg:mx-0">
              <BookCard book={featured} />
            </div>
            <div className="space-y-4">
              <p className="text-sm font-medium uppercase tracking-wide text-accent">
                Currently recommending
              </p>
              <h2 className="font-heading text-2xl font-semibold sm:text-3xl">
                {featured.title}
              </h2>
              <p className="text-muted-foreground">{featured.author}</p>
              <p className="max-w-xl text-base leading-relaxed">{featured.blurb}</p>
              <Button variant="outline" render={<Link href={`/reading-list/${featured.slug}`} />}>
                Read more &amp; join the discussion <ArrowRight className="ml-1 size-4" />
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6">
        <h2 className="font-heading text-2xl font-semibold sm:text-3xl">
          Have a book David should read next?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          Drop a comment on any book in the list, react to your favorites, or suggest something
          new — this list grows with the people who read it.
        </p>
        <Button className="mt-6" size="lg" render={<Link href="/reading-list" />}>
          Explore the full list <ArrowRight className="ml-1 size-4" />
        </Button>
      </section>
    </div>
  );
}
