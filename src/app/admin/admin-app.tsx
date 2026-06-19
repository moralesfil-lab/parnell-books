"use client";

import { useEffect, useState, FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { categories as allCategories, Category } from "@/lib/books";

type AdminBook = {
  slug: string;
  title: string;
  author: string;
  categories: Category[];
  blurb: string;
};

type AdminComment = {
  id: number;
  book_slug: string;
  book_title: string | null;
  name: string;
  body: string;
  created_at: string;
};

export function AdminApp() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    fetch("/api/admin/me")
      .then((r) => r.json())
      .then((d) => setAuthenticated(!!d.authenticated))
      .finally(() => setAuthChecked(true));
  }, []);

  if (!authChecked) {
    return <p className="text-sm text-muted-foreground">Loading…</p>;
  }

  if (!authenticated) {
    return <LoginForm onSuccess={() => setAuthenticated(true)} />;
  }

  return <Dashboard onLogout={() => setAuthenticated(false)} />;
}

function LoginForm({ onSuccess }: { onSuccess: () => void }) {
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        toast.error("Incorrect password.");
        return;
      }
      onSuccess();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-sm">
      <h1 className="font-heading text-2xl font-semibold">Admin sign-in</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Manage the reading list, moderate comments, and set the featured book.
      </p>
      <form onSubmit={onSubmit} className="mt-6 space-y-3">
        <Input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoFocus
          required
        />
        <Button type="submit" disabled={submitting} className="w-full">
          {submitting ? "Signing in…" : "Sign in"}
        </Button>
      </form>
    </div>
  );
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    onLogout();
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-heading text-2xl font-semibold">Admin</h1>
        <Button variant="ghost" onClick={logout}>
          Sign out
        </Button>
      </div>

      <Tabs defaultValue="books" className="mt-6">
        <TabsList>
          <TabsTrigger value="books">Books</TabsTrigger>
          <TabsTrigger value="comments">Comments</TabsTrigger>
          <TabsTrigger value="featured">Featured</TabsTrigger>
        </TabsList>
        <TabsContent value="books" className="mt-6">
          <BooksTab />
        </TabsContent>
        <TabsContent value="comments" className="mt-6">
          <CommentsTab />
        </TabsContent>
        <TabsContent value="featured" className="mt-6">
          <FeaturedTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}

const emptyForm = { title: "", author: "", blurb: "", categories: [] as Category[] };

function BookForm({
  initial,
  onSubmit,
  submitLabel,
}: {
  initial?: typeof emptyForm;
  onSubmit: (values: typeof emptyForm) => Promise<void>;
  submitLabel: string;
}) {
  const [values, setValues] = useState(initial ?? emptyForm);
  const [submitting, setSubmitting] = useState(false);

  function toggleCategory(c: Category) {
    setValues((v) => ({
      ...v,
      categories: v.categories.includes(c)
        ? v.categories.filter((x) => x !== c)
        : [...v.categories, c],
    }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onSubmit(values);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="space-y-1.5">
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          value={values.title}
          onChange={(e) => setValues((v) => ({ ...v, title: e.target.value }))}
          required
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="author">Author</Label>
        <Input
          id="author"
          value={values.author}
          onChange={(e) => setValues((v) => ({ ...v, author: e.target.value }))}
          required
        />
      </div>
      <div className="space-y-1.5">
        <Label>Categories</Label>
        <div className="flex flex-wrap gap-4">
          {allCategories.map((c) => (
            <label key={c} className="flex items-center gap-2 text-sm">
              <Checkbox
                checked={values.categories.includes(c)}
                onCheckedChange={() => toggleCategory(c)}
              />
              {c}
            </label>
          ))}
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="blurb">Why David recommends it</Label>
        <Textarea
          id="blurb"
          rows={3}
          value={values.blurb}
          onChange={(e) => setValues((v) => ({ ...v, blurb: e.target.value }))}
          required
        />
      </div>
      <Button type="submit" disabled={submitting}>
        {submitting ? "Saving…" : submitLabel}
      </Button>
    </form>
  );
}

function BooksTab() {
  const [books, setBooks] = useState<AdminBook[] | null>(null);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const res = await fetch("/api/admin/books");
    const data = await res.json();
    setBooks(data.books ?? []);
  }

  async function createBook(values: typeof emptyForm) {
    const res = await fetch("/api/admin/books", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      toast.error(data.error ?? "Could not add book.");
      return;
    }
    toast.success("Book added.");
    setShowAddForm(false);
    load();
  }

  async function updateBook(slug: string, values: typeof emptyForm) {
    const res = await fetch(`/api/admin/books/${slug}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      toast.error(data.error ?? "Could not update book.");
      return;
    }
    toast.success("Book updated.");
    setEditingSlug(null);
    load();
  }

  async function deleteBook(slug: string) {
    const res = await fetch(`/api/admin/books/${slug}`, { method: "DELETE" });
    if (!res.ok) {
      toast.error("Could not delete book.");
      return;
    }
    toast.success("Book deleted.");
    load();
  }

  if (books === null) {
    return <p className="text-sm text-muted-foreground">Loading…</p>;
  }

  return (
    <div className="space-y-6">
      {!showAddForm ? (
        <Button onClick={() => setShowAddForm(true)}>Add a book</Button>
      ) : (
        <div className="rounded-lg border border-border/60 p-4">
          <p className="mb-3 text-sm font-medium">New book</p>
          <BookForm onSubmit={createBook} submitLabel="Add book" />
          <Button variant="ghost" className="mt-2" onClick={() => setShowAddForm(false)}>
            Cancel
          </Button>
        </div>
      )}

      <div className="space-y-3">
        {books.map((book) =>
          editingSlug === book.slug ? (
            <div key={book.slug} className="rounded-lg border border-border/60 p-4">
              <p className="mb-3 text-sm font-medium">Editing: {book.title}</p>
              <BookForm
                initial={{
                  title: book.title,
                  author: book.author,
                  blurb: book.blurb,
                  categories: book.categories,
                }}
                onSubmit={(values) => updateBook(book.slug, values)}
                submitLabel="Save changes"
              />
              <Button variant="ghost" className="mt-2" onClick={() => setEditingSlug(null)}>
                Cancel
              </Button>
            </div>
          ) : (
            <div
              key={book.slug}
              className="flex items-start justify-between gap-4 rounded-lg border border-border/60 p-4"
            >
              <div>
                <p className="font-medium">{book.title}</p>
                <p className="text-sm text-muted-foreground">{book.author}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {book.categories.join(", ")}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <Button variant="outline" size="sm" onClick={() => setEditingSlug(book.slug)}>
                  Edit
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger render={<Button variant="ghost" size="sm" />}>
                    Delete
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete &quot;{book.title}&quot;?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This removes the book from the reading list. Its comments will remain in
                        the database but won&apos;t be visible anywhere.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={() => deleteBook(book.slug)}>
                        Delete
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}

function CommentsTab() {
  const [comments, setComments] = useState<AdminComment[] | null>(null);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const res = await fetch("/api/admin/comments");
    const data = await res.json();
    setComments(data.comments ?? []);
  }

  async function remove(id: number) {
    const res = await fetch(`/api/admin/comments/${id}`, { method: "DELETE" });
    if (!res.ok) {
      toast.error("Could not delete comment.");
      return;
    }
    toast.success("Comment deleted.");
    load();
  }

  if (comments === null) {
    return <p className="text-sm text-muted-foreground">Loading…</p>;
  }

  if (comments.length === 0) {
    return <p className="text-sm text-muted-foreground">No comments yet.</p>;
  }

  return (
    <div className="space-y-3">
      {comments.map((c) => (
        <div key={c.id} className="rounded-lg border border-border/60 p-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium">
                {c.name} <span className="text-muted-foreground">on</span>{" "}
                {c.book_title ?? c.book_slug}
              </p>
              <p className="mt-1 text-sm leading-relaxed whitespace-pre-wrap">{c.body}</p>
              <p className="mt-2 text-xs text-muted-foreground">
                {new Date(c.created_at).toLocaleString()}
              </p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => remove(c.id)}>
              Delete
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}

function FeaturedTab() {
  const [books, setBooks] = useState<AdminBook[] | null>(null);
  const [slug, setSlug] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch("/api/admin/books").then((r) => r.json()),
      fetch("/api/admin/featured").then((r) => r.json()),
    ]).then(([booksData, featuredData]) => {
      setBooks(booksData.books ?? []);
      setSlug(featuredData.slug ?? null);
    });
  }, []);

  async function save(newSlug: string) {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/featured", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: newSlug }),
      });
      if (!res.ok) {
        toast.error("Could not set featured book.");
        return;
      }
      setSlug(newSlug);
      toast.success("Featured book updated.");
    } finally {
      setSaving(false);
    }
  }

  if (books === null) {
    return <p className="text-sm text-muted-foreground">Loading…</p>;
  }

  return (
    <div className="max-w-sm space-y-3">
      <p className="text-sm text-muted-foreground">
        Shown as &quot;Currently recommending&quot; on the home page.
      </p>
      <Select
        value={slug ?? undefined}
        onValueChange={(value) => value && save(value)}
        disabled={saving}
      >
        <SelectTrigger>
          <SelectValue placeholder="Choose a book" />
        </SelectTrigger>
        <SelectContent>
          {books.map((b) => (
            <SelectItem key={b.slug} value={b.slug}>
              {b.title}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
