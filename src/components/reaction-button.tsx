"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getClientId } from "@/lib/client-id";
import { cn } from "@/lib/utils";

export function ReactionButton({ slug }: { slug: string }) {
  const [count, setCount] = useState<number | null>(null);
  const [active, setActive] = useState(false);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    fetch(`/api/books/${slug}/reactions`)
      .then((r) => r.json())
      .then((data) => setCount(data.count))
      .catch(() => setCount(0));
  }, [slug]);

  async function toggle() {
    if (pending) return;
    setPending(true);
    try {
      const clientId = getClientId();
      const res = await fetch(`/api/books/${slug}/reactions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clientId }),
      });
      const data = await res.json();
      setCount(data.count);
      setActive(data.active);
    } finally {
      setPending(false);
    }
  }

  return (
    <Button
      variant="outline"
      onClick={toggle}
      disabled={pending}
      className={cn("gap-2", active && "border-accent text-accent")}
    >
      <Heart className={cn("size-4", active && "fill-accent")} />
      {count === null ? "Found this useful" : `Found this useful (${count})`}
    </Button>
  );
}
