"use client";

import { useEffect, useState, FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type Comment = {
  id: number;
  name: string;
  body: string;
  created_at: string;
};

export function CommentsSection({ slug }: { slug: string }) {
  const [comments, setComments] = useState<Comment[] | null>(null);
  const [name, setName] = useState("");
  const [body, setBody] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    load();
  }, [slug]);

  async function load() {
    try {
      const res = await fetch(`/api/books/${slug}/comments`);
      const data = await res.json();
      setComments(data.comments ?? []);
    } catch {
      setComments([]);
    }
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !body.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch(`/api/books/${slug}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, comment: body, website }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        toast.error(data.error ?? "Something went wrong. Try again.");
        return;
      }
      setBody("");
      toast.success("Comment posted.");
      load();
    } catch {
      toast.error("Could not post your comment. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-8">
      <form onSubmit={onSubmit} className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-[1fr_2fr]">
          <Input
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={80}
            required
          />
          <input
            type="text"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
        </div>
        <Textarea
          placeholder="What did you take from this one?"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          maxLength={2000}
          rows={3}
          required
        />
        <Button type="submit" disabled={submitting}>
          {submitting ? "Posting…" : "Post comment"}
        </Button>
      </form>

      <div className="space-y-6">
        {comments === null && (
          <p className="text-sm text-muted-foreground">Loading comments…</p>
        )}
        {comments?.length === 0 && (
          <p className="text-sm text-muted-foreground">
            No comments yet — be the first to share your thoughts.
          </p>
        )}
        {comments?.map((c) => (
          <div key={c.id} className="border-b border-border/60 pb-4 last:border-none">
            <div className="flex items-baseline justify-between">
              <p className="font-medium">{c.name}</p>
              <p className="text-xs text-muted-foreground">
                {new Date(c.created_at).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </p>
            </div>
            <p className="mt-1 text-sm leading-relaxed whitespace-pre-wrap">{c.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
