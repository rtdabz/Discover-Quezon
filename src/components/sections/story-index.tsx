"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { ArticleCard, type ArticlePreview } from "@/components/cards/article-card";

export function StoryIndex({ articles }: { articles: ArticlePreview[] }) {
  const [query, setQuery] = useState("");
  const [section, setSection] = useState("All");
  const sections = ["All", ...new Set(articles.map((item) => item.section))];
  const term = query.trim().toLowerCase();
  const results = articles.filter((article) =>
    (section === "All" || section === article.section) &&
    [article.title, article.excerpt, article.section].some((text) => text.toLowerCase().includes(term)),
  );
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <h2 className="font-editorial text-4xl font-semibold text-primary">Story archive</h2>
        <label className="flex h-12 w-full items-center gap-3 rounded-full border border-input bg-surface px-4 focus-within:ring-2 focus-within:ring-primary sm:w-80">
          <Search className="size-5 shrink-0 text-secondary" />
          <input type="search" aria-label="Search stories" placeholder="Search stories" className="w-full min-w-0 bg-transparent outline-none"
            value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
      </div>
      <div className="my-6 flex flex-wrap items-center gap-2" role="group" aria-label="Filter stories by section">
        {sections.map((name) => (
          <button key={name} type="button" aria-pressed={name === section} onClick={() => setSection(name)}
            className="min-h-11 cursor-pointer rounded-full border border-border-strong bg-surface px-4 text-sm font-medium text-primary hover:border-primary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-on-media">
            {name}
          </button>
        ))}
        <span className="ml-auto text-sm text-muted-foreground" role="status">{results.length} {results.length === 1 ? "story" : "stories"}</span>
      </div>
      {results.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((article) => <ArticleCard key={article.id} article={article} />)}
        </div>
      ) : (
        <div className="py-12 text-center">
          <p className="font-editorial text-2xl text-primary">No matching stories</p>
          <button className="mt-4 cursor-pointer underline" onClick={() => { setQuery(""); setSection("All"); }}>Clear filters</button>
        </div>
      )}
    </section>
  );
}
