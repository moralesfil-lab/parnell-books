import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About David Parnell",
  description:
    "Crisis management and business continuity leader, retired FBI Special Agent, and U.S. Marine.",
};

const timeline = [
  {
    period: "1993 – 1997",
    role: "Non-Commissioned Officer",
    org: "United States Marine Corps",
    detail:
      "Managed administrative functions including personnel records, documentation, scheduling, support, compliance, and mentoring junior staff at Marine Corps Air Ground Combat Center, CA.",
  },
  {
    period: "2002 – 2004",
    role: "Process Control Analyst",
    org: "Las Vegas Valley Water District",
    detail:
      "Oversaw control systems for water treatment and distribution, including SCADA system monitoring, process optimization, troubleshooting, and regulatory compliance.",
  },
  {
    period: "2004 – 2025",
    role: "Special Agent",
    org: "Federal Bureau of Investigation",
    detail:
      "21 years in the San Francisco Bay Area focused on crisis management and security operations, special events coordination, and reputation management.",
  },
  {
    period: "Apr 2025 – Jun 2026",
    role: "Manager, Global Security Operations & Intelligence",
    org: "Roblox",
    detail:
      "Led global security operations, travel risk intelligence, GSOC modernization, and security intelligence functions supporting Roblox's global workforce and facilities.",
  },
  {
    period: "Jun 2026 – Present",
    role: "Manager, Crisis & Business Continuity",
    org: "Roblox Global Security",
    detail:
      "Responsible for crisis management, business continuity, emergency preparedness, and incident response programs supporting Roblox's global operations.",
  },
];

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

      <h2 className="mt-16 font-heading text-2xl font-semibold">Career timeline</h2>
      <ol className="mt-8 space-y-8 border-l border-border/60 pl-6">
        {timeline.map((item) => (
          <li key={item.period} className="relative">
            <span className="absolute -left-[1.95rem] top-1.5 size-2.5 rounded-full bg-accent" />
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {item.period}
            </p>
            <p className="mt-1 font-heading text-lg font-medium">{item.role}</p>
            <p className="text-sm text-muted-foreground">{item.org}</p>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed">{item.detail}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
