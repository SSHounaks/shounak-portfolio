'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { TerminalCard } from '@/components/terminal-card';
import { TechIcon } from '@/components/tech-icon';
import { techBrandColor } from '@/lib/tech-icons';
import { cn } from '@/lib/utils';

const tagColors: Record<string, { active: string; hover: string }> = {
  react: { active: 'text-sky-300', hover: 'hover:text-sky-300' },
  css: { active: 'text-pink-300', hover: 'hover:text-pink-300' },
  ui: { active: 'text-purple-300', hover: 'hover:text-purple-300' },
  rust: { active: 'text-orange-300', hover: 'hover:text-orange-300' },
  wasm: { active: 'text-yellow-300', hover: 'hover:text-yellow-300' },
  performance: { active: 'text-emerald-300', hover: 'hover:text-emerald-300' },
  nextjs: { active: 'text-white', hover: 'hover:text-white' },
  mdx: { active: 'text-cyan-300', hover: 'hover:text-cyan-300' },
  velite: { active: 'text-indigo-300', hover: 'hover:text-indigo-300' },
  design: { active: 'text-rose-300', hover: 'hover:text-rose-300' },
  'system-design': { active: 'text-violet-300', hover: 'hover:text-violet-300' },
  security: { active: 'text-red-300', hover: 'hover:text-red-300' },
  architecture: { active: 'text-blue-300', hover: 'hover:text-blue-300' },
  java: { active: 'text-orange-400', hover: 'hover:text-orange-400' },
  linux: { active: 'text-lime-300', hover: 'hover:text-lime-300' },
  observability: { active: 'text-fuchsia-300', hover: 'hover:text-fuchsia-300' },
};

const defaultTagColor = { active: 'text-amber-300', hover: 'hover:text-amber-300' };

function tagColor(tag: string) {
  return tagColors[tag.toLowerCase()] ?? defaultTagColor;
}

function tagClass(tag: string) {
  return tagColor(tag).active;
}

export interface BlogPostSummary {
  slug: string;
  title: string;
  date: string;
  excerpt?: string;
  image?: string;
  icon?: string;
  tags?: string[];
}

interface BlogListingProps {
  posts: BlogPostSummary[];
  serverYear: string;
}

const subscribeToYear = () => () => {};
const getClientYear = () => String(new Date().getFullYear());

export function BlogListing({ posts, serverYear }: BlogListingProps) {
  const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set());
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [yearOverrides, setYearOverrides] = useState<Record<string, boolean>>({});
  const currentYear = useSyncExternalStore(
    subscribeToYear,
    getClientYear,
    () => serverYear,
  );

  const sorted = useMemo(
    () => [...posts].sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug)),
    [posts],
  );

  const allTags = useMemo(() => {
    const tags = new Map<string, string>();
    sorted.forEach((post) => {
      (post.tags ?? []).forEach((tag) => {
        const key = tag.toLowerCase();
        if (!tags.has(key)) tags.set(key, tag);
      });
    });
    return [...tags.values()].sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
  }, [sorted]);

  const filtered = useMemo(() => {
    if (selectedTags.size === 0) return sorted;
    return sorted.filter((post) => {
      const postTags = new Set((post.tags ?? []).map((tag) => tag.toLowerCase()));
      return [...selectedTags].every((tag) => postTags.has(tag));
    });
  }, [sorted, selectedTags]);

  const grouped = useMemo(() => {
    const years = new Map<string, BlogPostSummary[]>();
    filtered.forEach((post) => {
      const year = post.date.slice(0, 4);
      const list = years.get(year);
      if (list) list.push(post);
      else years.set(year, [post]);
    });
    return [...years.entries()].sort(([a], [b]) => b.localeCompare(a));
  }, [filtered]);

  const isYearOpen = (year: string) => {
    const override = yearOverrides[year];
    if (override !== undefined) return override;
    if (selectedTags.size > 0) return true;
    return year === currentYear;
  };

  const toggleTag = (tag: string) => {
    const key = tag.toLowerCase();
    setSelectedTags((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
    setYearOverrides({});
  };

  const toggleYear = (year: string) => {
    setYearOverrides((prev) => ({ ...prev, [year]: !isYearOpen(year) }));
  };

  const clearFilters = () => {
    setSelectedTags(new Set());
    setYearOverrides({});
  };

  return (
    <div className="min-h-screen bg-background px-6 md:px-10 max-w-[900px] mx-auto pt-24 pb-6 md:pb-10">
      <header className="mb-12">
        <div className="font-mono text-xs text-emerald-400/70 mb-2">// SYSLOG v2.0</div>
        <h1 className="font-display-lg text-[32px] md:text-[42px] text-white font-bold mb-2">
          <span className="text-emerald-400">_logs</span>
        </h1>
        <p className="font-mono text-[13px] text-white/50 max-w-2xl">
          Technical writings, thoughts, and explorations.
        </p>
      </header>

      {allTags.length > 0 && (
        <div className="mb-10 font-mono text-[13px]">
          <button
            type="button"
            onClick={() => setFiltersOpen((open) => !open)}
            aria-expanded={filtersOpen}
            className="group flex cursor-pointer items-center gap-2 text-left text-white/55 transition-colors hover:text-white/70"
          >
            <span>Filter</span>
            <span className="material-symbols-outlined text-[16px] leading-none text-white/40 transition-colors group-hover:text-emerald-400/70">
              {filtersOpen ? 'expand_more' : 'chevron_right'}
            </span>
            {selectedTags.size > 0 && (
              <span className="text-white/35">[{selectedTags.size} active]</span>
            )}
          </button>
          {filtersOpen && (
            <div className="mt-2 flex flex-wrap items-center gap-x-1 gap-y-2">
              <span className="text-white/35">[</span>
              {allTags.map((tag, i) => {
                const active = selectedTags.has(tag.toLowerCase());
                return (
                  <span key={tag} className="inline-flex items-center">
                    {i > 0 && <span className="text-white/30 mr-1">,</span>}
                    <button
                      type="button"
                      onClick={() => toggleTag(tag)}
                      aria-pressed={active}
                      aria-label={`${active ? 'Remove' : 'Add'} tag filter: ${tag}`}
                      className={cn(
                        'cursor-pointer font-bold transition-all duration-150',
                        active
                          ? cn(
                              tagClass(tag),
                              'underline decoration-2 underline-offset-4 drop-shadow-[0_0_8px_currentColor]',
                            )
                          : cn('text-white/45', tagColor(tag).hover),
                      )}
                    >
                      {tag}
                    </button>
                  </span>
                );
              })}
              <span className="text-white/35">]</span>
            </div>
          )}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="font-mono text-xs text-zinc-400 mb-3 tracking-widest">
            {selectedTags.size > 0 ? '// NO MATCHES' : '// EMPTY'}
          </div>
          <div className="font-mono text-zinc-400 text-[12px] leading-relaxed space-y-3">
            <p className="text-xs text-zinc-400">{'> cat /var/log/blog.log'}</p>
            <p className="text-xs text-zinc-400">{'> '}</p>
            {selectedTags.size > 0 ? (
              <>
                <p className="text-base font-bold text-red-500/30 py-3">
                  [WARN]  No entries matching [{selectedTags.size > 1 ? 'all selected tags' : 'tag'}]
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="cursor-pointer text-xs text-emerald-400/70 underline decoration-zinc-700 underline-offset-4 transition-colors hover:text-emerald-400 hover:decoration-emerald-400"
                >
                  reset filters
                </button>
              </>
            ) : (
              <p className="text-base font-bold text-red-500/30 py-3">[WARN]  No entries found</p>
            )}
            <p className="text-sm text-zinc-600/60 pb-3">{'> Coming soon...'}</p>
            <p className="text-xs text-zinc-400">{'> '}</p>
            <p className="text-[11px] text-zinc-400 animate-pulse">{'_'}</p>
          </div>
        </div>
      ) : (
        grouped.map(([year, yearPosts]) => {
          const isOpen = isYearOpen(year);
          return (
            <div key={year} className={cn('mb-8', isOpen && 'mb-10')}>
              <button
                type="button"
                onClick={() => toggleYear(year)}
                aria-expanded={isOpen}
                className={cn(
                  'group flex w-full cursor-pointer items-center gap-2 text-left font-mono text-[13px] text-emerald-400/80',
                  isOpen && 'mb-5',
                )}
              >
                <span className="text-emerald-400/70">//</span>
                <span>{year}</span>
                <span className="material-symbols-outlined text-[16px] leading-none text-white/40 transition-colors group-hover:text-emerald-400/70">
                  {isOpen ? 'expand_more' : 'chevron_right'}
                </span>
                <span className="h-px flex-1 bg-emerald-500/10"></span>
              </button>
              {isOpen && (
                <div className="space-y-5">
                  {yearPosts.map((post) => (
                    <Link key={post.slug} href={`/blog/${post.slug}`} className="block group">
                      <TerminalCard variant="primary" className="!bg-black">
                        <div className="p-6 font-mono flex items-stretch gap-4">
                          {post.image ? (
                            <div className="relative w-20 shrink-0 overflow-hidden rounded border border-emerald-500/20 bg-black">
                              <Image src={post.image} alt="" fill sizes="80px" className="object-cover" />
                            </div>
                          ) : post.icon ? (
                            <div className="flex w-20 shrink-0 items-center justify-center rounded border border-emerald-500/20 bg-black p-3">
                              <TechIcon tech={post.icon} color={techBrandColor(post.icon)} className="h-full w-full" />
                            </div>
                          ) : null}
                          <div className="flex min-w-0 flex-1 flex-col gap-3">
                            <div className="flex items-center gap-3 text-[11px]">
                              <span className="text-emerald-400/70">&gt;</span>
                              <span className="text-white/55">{post.date.slice(0, 10)}</span>
                              <span className="ml-auto whitespace-nowrap uppercase tracking-wider">
                                <span className="text-white/35">[</span>
                                {post.tags?.length
                                  ? post.tags.map((tag, i) => (
                                      <span key={tag}>
                                        {i > 0 ? <span className="text-white/30">, </span> : null}
                                        <span className={`${tagClass(tag)} font-bold`}>{tag}</span>
                                      </span>
                                    ))
                                  : null}
                                <span className="text-white/35">]</span>
                              </span>
                            </div>
                            <h2 className="text-[18px] md:text-[20px] text-white font-bold leading-snug group-hover:text-emerald-300 transition-colors">
                              {post.title}
                            </h2>
                            <p className="text-white/50 text-[13px] leading-relaxed">
                              {post.excerpt}
                            </p>
                          </div>
                        </div>
                      </TerminalCard>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}
