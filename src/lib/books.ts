export type Category = "Leadership" | "Emergency Management" | "Health & Welfare";

export type Book = {
  slug: string;
  title: string;
  author: string;
  categories: Category[];
  blurb: string;
};

function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const raw: Omit<Book, "slug">[] = [
  // Leadership
  {
    title: "Silos, Politics, and Turf Wars",
    author: "Patrick Lencioni",
    categories: ["Leadership"],
    blurb:
      "Understand how internal divisions and misaligned goals undermine collaboration and performance.",
  },
  {
    title: "The Five Dysfunctions of a Team",
    author: "Patrick Lencioni",
    categories: ["Leadership"],
    blurb:
      "Understand the root causes of team failure, like lack of trust and accountability, and learn actionable steps to address these issues.",
  },
  {
    title: "Team of Teams: New Rules of Engagement for a Complex World",
    author: "Gen. Stanley McChrystal (Ret.), Tatum Collins, David Silverman & Chris Fussell",
    categories: ["Leadership"],
    blurb:
      "Understand how traditional, hierarchical structures fail in fast-paced, complex environments, and why adaptability, trust, and shared consciousness are crucial for success.",
  },
  {
    title: "One Mission",
    author: "Chris Fussell & C.W. Goodyear",
    categories: ["Leadership"],
    blurb:
      "Reveals how to align teams around a shared purpose to break down silos and drive coordinated action across an organization.",
  },
  {
    title: "Leaders: Myth and Reality",
    author: "Gen. Stanley McChrystal (Ret.), Jeff Eggers, & Jason Mangone",
    categories: ["Leadership", "Emergency Management"],
    blurb:
      "Challenges common assumptions about leadership by examining real, often messy paths of famous leaders from history and today.",
  },
  {
    title: "Fight Like a Girl: The Truth Behind How Female Marines Are Trained",
    author: "Kate Germano & Kelly Kennedy",
    categories: ["Leadership"],
    blurb:
      "A powerful look at leadership, resilience, and defying expectations through the lens of combat, sports, and personal transformation.",
  },
  {
    title: "Faith Through the Storm: Memories of Major James Capers",
    author: "Maj. James Capers (Ret.) & Buz Sawyer",
    categories: ["Leadership"],
    blurb:
      "A deeply personal account of courage, sacrifice, and unwavering faith in the face of adversity.",
  },
  {
    title: "The Burden of Command",
    author: "John B. Edwards",
    categories: ["Leadership"],
    blurb:
      "A practical guide for leaders, supervisors, and managers, offering strategies and tactics for effective leadership in both public and private sector workplaces.",
  },
  {
    title: "Call Sign Chaos: Learning to Lead",
    author: "Gen. James Mattis (Ret.) & Bing West",
    categories: ["Leadership"],
    blurb:
      "Emphasizes the value of reading, preparation, and principled leadership in both military and civilian life.",
  },
  {
    title: "The No Asshole Rule: Building a Civilized Workplace and Surviving One That Isn't",
    author: "Robert L. Sutton, PhD",
    categories: ["Leadership"],
    blurb:
      "Explores how toxic workplace behavior can damage team morale and productivity.",
  },
  {
    title: "It's Your Ship: Management Techniques from the Best Damn Ship in the Navy",
    author: "Captain D. Michael Abrashoff",
    categories: ["Leadership"],
    blurb:
      "Highlights how empowering individuals, listening actively, and cultivating trust can dramatically improve performance.",
  },
  {
    title: "Geronimo: Leadership Strategies of an American Warrior",
    author: "Buddy Levy",
    categories: ["Leadership"],
    blurb: "Focuses on resilience, adaptability, and unconventional thinking.",
  },
  {
    title: "Give and Take: Why Helping Others Drives Our Success",
    author: "Adam Grant",
    categories: ["Leadership"],
    blurb: "Explores how people operate as givers, takers, or matchers in professional settings.",
  },
  {
    title:
      "Leadership and Training for the Fight: Using Special Operations Principles to Succeed in Law Enforcement, Business, and War",
    author: "MSG Paul R. Howe (Ret.)",
    categories: ["Leadership"],
    blurb: "Emphasizes the importance of preparation, mental toughness, and realistic training.",
  },
  {
    title: "Field Command",
    author: "Charles \"Sid\" Heal",
    categories: ["Leadership"],
    blurb:
      "Offers a comprehensive look at the principles of command and control during critical incidents.",
  },
  {
    title: "Sound Doctrine: A Tactical Primer",
    author: "Charles \"Sid\" Heal",
    categories: ["Leadership"],
    blurb: "Provides foundational principles for responding to critical incidents.",
  },

  // Emergency Management
  {
    title: "Effective Crisis Communication: Moving from Crisis to Opportunity",
    author: "Robert R. Ulmer, Timothy L. Sellnow & Matthew W. Seeger",
    categories: ["Emergency Management"],
    blurb:
      "Offers a comprehensive guide to navigating organizational crises by transforming challenges into opportunities.",
  },
  {
    title: "Disaster Policy & Politics: Emergency Management and Homeland Security (3rd ed.)",
    author: "Richard Sylves",
    categories: ["Emergency Management"],
    blurb:
      "Offers a comprehensive exploration of how disasters influence U.S. public policy, governance, and intergovernmental coordination.",
  },
  {
    title: "Technology and Emergency Management",
    author: "John C. Pine",
    categories: ["Emergency Management"],
    blurb:
      "Offers a comprehensive exploration of how modern technologies enhance all phases of emergency management, from planning and mitigation to response and recovery.",
  },
  {
    title: "Lessons of Disaster: Policy Change After Catastrophic Events",
    author: "Thomas A. Birkland",
    categories: ["Emergency Management"],
    blurb: "Explores the conditions under which critical events led to substantive policy changes.",
  },
  {
    title: "The Unthinkable: Who Survives When Disaster Strikes - and Why",
    author: "Amanda Ripley",
    categories: ["Emergency Management"],
    blurb: "A compelling exploration of human behavior in crisis situations.",
  },
  {
    title: "The Ostrich Paradox: Why We Underprepare for Disasters",
    author: "Robert Meyer and Howard Kunreuther",
    categories: ["Emergency Management"],
    blurb:
      "Explores the psychological biases that cause individuals and institutions to ignore or underestimate disaster risks.",
  },
  {
    title: "The Devil Never Sleeps: Learning to Live in an Age of Disasters",
    author: "Juliette Kayyem",
    categories: ["Emergency Management"],
    blurb: "Presents a proactive approach to crisis management, emphasizing that disasters are inevitable.",
  },
  {
    title: "Weapons of Math Destruction: How Big Data Increases Inequality and Threatens Democracy",
    author: "Cathy O'Neil",
    categories: ["Emergency Management"],
    blurb:
      "A compelling critique of how unchecked algorithms and predictive models can perpetuate social injustice.",
  },
  {
    title: "Risk: A User's Guide",
    author: "Gen. Stanley McChrystal (Ret.) & Anna Butrico",
    categories: ["Emergency Management"],
    blurb:
      "Offers a perspective on managing risk, emphasizing leadership and organizational resilience over predictive models.",
  },
  {
    title: "Red Team: How to Succeed by Thinking Like the Enemy",
    author: "Micah Zenko",
    categories: ["Emergency Management"],
    blurb:
      "Explores the practice of red teaming - adopting an adversary's perspective to identify vulnerabilities and improve decision-making.",
  },
  {
    title: "Same as Ever: Timeless Lessons on Risk, Opportunity, and Living a Good Life",
    author: "Morgan Housel",
    categories: ["Emergency Management"],
    blurb:
      "Delves into the enduring patterns of human behavior that persist despite technological and societal changes.",
  },

  // Health & Welfare
  {
    title: "Emotional Survival for Law Enforcement: A Guide for Officers and Their Families",
    author: "Kevin M. Gilmartin",
    categories: ["Health & Welfare"],
    blurb:
      "A foundational resource that addresses the psychological challenges faced by first responders and their families.",
  },
  {
    title: "The Body Keeps the Score: Brain, Mind, and Body in the Healing of Trauma",
    author: "Bessel van der Kolk, M.D.",
    categories: ["Health & Welfare"],
    blurb: "Explores how trauma reshapes the body and brain, deeply affecting emotions, memory, and overall well-being.",
  },
];

export const books: Book[] = raw.map((b) => ({ ...b, slug: slugify(b.title) }));

export const categories: Category[] = ["Leadership", "Emergency Management", "Health & Welfare"];

export function getBookBySlug(slug: string): Book | undefined {
  return books.find((b) => b.slug === slug);
}

export function getBooksByCategory(category: Category): Book[] {
  return books.filter((b) => b.categories.includes(category));
}
