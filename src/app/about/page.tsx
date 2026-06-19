import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About David Parnell",
  description:
    "Crisis management and business continuity leader, retired FBI Special Agent, and U.S. Marine.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
        <Image
          src="/david-parnell.jpg"
          alt="David Parnell"
          width={120}
          height={120}
          className="size-28 shrink-0 rounded-2xl border border-border/60 object-cover sm:size-32"
          priority
        />
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-accent">About</p>
          <h1 className="mt-2 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            David Parnell
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Crisis Management &amp; Business Continuity Leader &middot; Global Security &amp;
            Emergency Management &middot; Retired FBI Special Agent
          </p>
        </div>
      </div>

      <div className="mt-8 space-y-4 text-base leading-relaxed">
        <p>
          David is a crisis management, business continuity, emergency management, and global
          security professional with more than 20 years of experience leading preparedness,
          response, and resilience programs across government and the private sector.
        </p>
        <p>
          He spent 21 years as a Special Agent with the Federal Bureau of Investigation, where his
          work centered on crisis management, critical incident response, special event security,
          operational readiness, and multi-agency coordination. Before the FBI, he served as a
          Non-Commissioned Officer in the United States Marine Corps — an experience that shaped
          his approach to leadership under pressure long before he carried a badge.
        </p>
        <p>
          Today, David leads Crisis &amp; Business Continuity for Roblox Global Security, where he
          builds preparedness, response, and resilience programs for one of the world&apos;s
          largest online platforms. He&apos;s passionate about helping organizations — and the
          people in them — build resilience and navigate complex incidents and emerging risks.
        </p>
        <p>
          This reading list is the byproduct of two decades spent thinking seriously about how
          people lead, how organizations fail, and how individuals stay well while doing hard
          work. He shares it because his colleagues kept asking for the next title — so now
          everyone can ask at once.
        </p>
      </div>

      <Link
        href="https://www.linkedin.com/in/david-parnell-27134110a/"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
      >
        Connect on LinkedIn <ArrowUpRight className="size-3.5" />
      </Link>
    </div>
  );
}
