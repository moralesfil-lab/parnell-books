import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          &copy; {new Date().getFullYear()} David Parnell. Recommendations shared for
          colleagues, friends, and anyone building resilience.
        </p>
        <div className="flex items-center gap-4">
          <Link href="/reading-list" className="hover:text-foreground">
            Reading List
          </Link>
          <Link href="/about" className="hover:text-foreground">
            About
          </Link>
          <a
            href="https://www.linkedin.com/in/david-parnell-27134110a/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground"
          >
            LinkedIn
          </a>
          <Link href="/admin" className="text-muted-foreground/50 hover:text-foreground">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
