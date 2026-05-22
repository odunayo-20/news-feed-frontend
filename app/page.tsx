'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { useArticles, Article } from '@/hooks/useNews';
import { useEchoChannel } from '@/hooks/useEchoChannel';
import { fetchUserProfile } from '@/app/actions/users';
import { logoutAction } from '@/app/actions/auth';

export default function Home() {
  const router = useRouter();
  const [liveTime, setLiveTime] = useState('--:--:-- EST');
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [popularPage, setPopularPage] = useState(1);

  // Fetch user profile to handle auth state in header
  const { data: user } = useQuery({
    queryKey: ['user-profile'],
    queryFn: fetchUserProfile,
    retry: false,
  });

  // Fetch all articles for Hero, Featured, and Sidebar
  const { data: allArticles, isLoading: allLoading } = useArticles('all');

  // Fetch filtered articles for the Popular News section
  const { data: popularArticles, isLoading: popularLoading } = useArticles(activeFilter, popularPage);

  // Reset page when active category filter changes
  useEffect(() => {
    setPopularPage(1);
  }, [activeFilter]);

  // Live EST Clock
  useEffect(() => {
    const updateClock = () => {
      const nycTime = new Date().toLocaleTimeString('en-US', {
        timeZone: 'America/New_York',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      setLiveTime(`${nycTime} EST`);
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleLogout = async () => {
    await logoutAction();
    window.location.reload();
  };

  // Partition articles
  const heroArticle = allArticles?.data?.[0];
  const sideArticles = allArticles?.data?.slice(1, 3) || [];
  const featuredArticles = allArticles?.data?.slice(3, 6) || [];

  // Latest News: seeded from API, updated in real-time via Echo
  const [latestArticles, setLatestArticles] = useState<Article[]>([]);
  useEffect(() => {
    if (allArticles?.data) {
      setLatestArticles(allArticles.data.slice(6, 9));
    }
  }, [allArticles]);

  const handleNewArticle = useCallback((article: Article) => {
    setLatestArticles((prev) => {
      if (prev.some((a) => a.id === article.id)) return prev;
      // Keep only the 3 most recent
      return [article, ...prev].slice(0, 3);
    });
  }, []);

  useEchoChannel(handleNewArticle);

  const categoryColor: { [key: string]: string } = {
    technology: 'bg-emerald-700 border-emerald-500',
    business: 'bg-purple-700 border-purple-500',
    science: 'bg-cyan-700 border-cyan-500',
    health: 'bg-rose-700 border-rose-500',
    entertainment: 'bg-amber-600 border-amber-500',
    default: 'bg-slate-700 border-slate-500',
  };

  return (
  <>
     {/* Header */}

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column - Articles */}
        <div className="lg:col-span-8 space-y-12">
          {/* Hero Section */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {allLoading ? (
              <div className="md:col-span-3 py-20 text-center bg-presidential-800 border border-slate-800 rounded-sm">
                <span className="text-sm font-mono text-slate-400 animate-pulse">Decrypting primary briefing streams...</span>
              </div>
            ) : !heroArticle ? (
              <div className="md:col-span-3 py-20 text-center bg-presidential-800 border border-slate-800 rounded-sm">
                <span className="text-sm font-mono text-slate-500">No reports logged in the terminal database.</span>
              </div>
            ) : (
              <>
                {/* Featured Article */}
                <Link
                  href={`/articles/${heroArticle.id}`}
                  className="md:col-span-2 border border-slate-800 bg-presidential-800 flex flex-col justify-between group relative overflow-hidden rounded-sm hover:border-gold-600/50 transition-all"
                >
                  <div className="aspect-[16/10] bg-slate-950 relative overflow-hidden border-b border-slate-800">
                    <div className="absolute inset-0 bg-gradient-to-t from-presidential-900 via-transparent to-transparent z-10"></div>
                    <span className={`absolute top-3 left-3 z-20 text-white font-mono text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 border ${categoryColor[heroArticle.category?.toLowerCase()] || categoryColor.default}`}>
                      {heroArticle.category || 'News'}
                    </span>
                    {heroArticle.image_url ? (
                      <img
                        src={heroArticle.image_url}
                        alt={heroArticle.title}
                        className="w-full h-full object-cover filter contrast-[1.15] group-hover:scale-102 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-presidential-950 font-serif text-gold-500 text-xl">
                        ★ kingnews
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h2 className="text-2xl md:text-3xl font-serif font-bold text-white leading-tight mb-3 group-hover:text-gold-400 transition-colors line-clamp-3">
                      {heroArticle.title}
                    </h2>
                    {heroArticle.summary && (
                      <p className="text-xs text-slate-400 mb-4 line-clamp-2 leading-relaxed">
                        {heroArticle.summary}
                      </p>
                    )}
                    <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
                      <span>🕒 Source: {heroArticle.source_name || 'Editorial'}</span>
                      {heroArticle.author && (
                        <span className="text-gold-500">✍ {heroArticle.author}</span>
                      )}
                    </div>
                  </div>
                </Link>

                {/* Side Articles */}
                <div className="space-y-4 flex flex-col justify-between">
                  {sideArticles.map((article) => (
                    <Link
                      key={article.id}
                      href={`/articles/${article.id}`}
                      className="border border-slate-800 bg-presidential-800 flex-1 flex flex-col group rounded-sm hover:border-gold-600/50 transition-all"
                    >
                      <div className="h-28 bg-slate-950 relative overflow-hidden">
                        <span className={`absolute top-2 left-2 z-20 text-white font-mono text-[9px] font-bold uppercase px-1.5 py-0.5 ${categoryColor[article.category?.toLowerCase()] || categoryColor.default}`}>
                          {article.category || 'News'}
                        </span>
                        {article.image_url && (
                          <img
                            src={article.image_url}
                            alt={article.title}
                            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                          />
                        )}
                      </div>
                      <div className="p-3 flex-1 flex flex-col justify-between">
                        <h3 className="text-xs font-serif font-bold text-slate-100 line-clamp-2 group-hover:text-gold-400 transition-colors leading-snug">
                          {article.title}
                        </h3>
                        <span className="text-[9px] font-mono text-slate-500 mt-1">🕒 {article.source_name || 'Intelligence'}</span>
                      </div>
                    </Link>
                  ))}
                  {sideArticles.length === 0 && (
                    <div className="flex-grow border border-dashed border-slate-800 flex items-center justify-center text-xs font-mono text-slate-600">
                      Empty Index Slots
                    </div>
                  )}
                </div>
              </>
            )}
          </section>

          {/* Popular News Section */}
          <section className="border-t border-slate-800 pt-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-3 mb-6 gap-4">
              <h2 className="text-xl font-serif font-bold text-white tracking-tight flex items-center gap-2">
                <span className="w-2 h-2 bg-gold-400"></span> Popular News
              </h2>
              <div className="flex flex-wrap gap-2 text-xs font-mono">
                {['all', 'technology', 'business', 'science', 'health', 'entertainment'].map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveFilter(category)}
                    className={`px-2 py-1 uppercase font-semibold transition-colors rounded-sm border ${
                      activeFilter === category
                        ? 'bg-gold-500 text-presidential-950 border-gold-600'
                        : 'bg-presidential-800 text-slate-400 border-slate-800 hover:text-white'
                    }`}
                  >
                    {category === 'all' ? 'All News' : category}
                  </button>
                ))}
              </div>
            </div>

            {popularLoading ? (
              <div className="py-20 text-center font-mono text-xs text-slate-500 animate-pulse">
                Filtering records...
              </div>
            ) : !popularArticles?.data || popularArticles.data.length === 0 ? (
              <div className="py-20 text-center font-mono text-xs text-slate-500">
                No popular briefs logged in this category.
              </div>
            ) : (
              <>
                {/* Popular Articles Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {popularArticles.data.slice(0, 2).map((article) => (
                    <Link
                      key={article.id}
                      href={`/articles/${article.id}`}
                      className="border border-slate-800 bg-presidential-800/40 p-4 flex flex-col justify-between group rounded-sm hover:border-gold-600/50 transition-all"
                    >
                      <div className="aspect-video bg-slate-950 mb-4 overflow-hidden relative border border-slate-800">
                        <span className={`absolute top-2 left-2 z-20 text-white font-mono text-[9px] font-bold uppercase px-1.5 py-0.5 border ${categoryColor[article.category?.toLowerCase()] || categoryColor.default}`}>
                          {article.category || 'News'}
                        </span>
                        {article.image_url && (
                          <img
                            src={article.image_url}
                            alt={article.title}
                            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                          />
                        )}
                      </div>
                      <h3 className="text-base font-serif font-bold text-slate-100 group-hover:text-gold-400 transition-colors mb-2 line-clamp-2 leading-snug">
                        {article.title}
                      </h3>
                      <span className="text-[10px] font-mono text-slate-500">🕒 {article.source_name || 'System Network'}</span>
                    </Link>
                  ))}
                </div>

                {/* Small Article List */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {popularArticles.data.slice(2, 4).map((article) => (
                    <Link
                      key={article.id}
                      href={`/articles/${article.id}`}
                      className="flex gap-4 p-3 border border-slate-800/60 bg-presidential-800/20 hover:border-gold-600/50 hover:bg-presidential-800/40 transition-colors rounded-sm group"
                    >
                      <div className="w-24 h-20 bg-slate-950 shrink-0 overflow-hidden border border-slate-800">
                        {article.image_url && (
                          <img
                            src={article.image_url}
                            alt={article.title}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <div className="flex flex-col justify-between">
                        <div>
                          <h4 className="text-xs font-serif font-bold text-white line-clamp-2 group-hover:text-gold-400 transition-colors leading-tight">
                            {article.title}
                          </h4>
                          {article.summary && (
                            <p className="text-[10px] text-slate-400 line-clamp-1 mt-1 font-sans">
                              {article.summary}
                            </p>
                          )}
                        </div>
                        <span className="text-[9px] font-mono text-slate-500 block mt-1">🕒 {article.source_name || 'Public dispatch'}</span>
                      </div>
                    </Link>
                  ))}
                </div>

                {/* Popular News Pagination Controls */}
                {popularArticles?.meta && popularArticles.meta.last_page > 1 && (
                  <div className="flex justify-center items-center gap-4 mt-8 pt-6 border-t border-slate-800">
                    <button
                      onClick={() => setPopularPage((p) => Math.max(1, p - 1))}
                      disabled={popularPage === 1}
                      className="px-3 py-1.5 border border-slate-700 bg-presidential-800 text-slate-300 font-mono text-xs hover:border-gold-500 hover:text-white disabled:opacity-30 disabled:hover:text-slate-300 disabled:hover:border-slate-700 transition-colors uppercase font-semibold rounded-sm"
                    >
                      ← PREV
                    </button>
                    <span className="text-xs font-mono text-slate-400">
                      PAGE {popularPage} OF {popularArticles.meta.last_page}
                    </span>
                    <button
                      onClick={() => setPopularPage((p) => Math.min(popularArticles.meta!.last_page, p + 1))}
                      disabled={popularPage === popularArticles.meta.last_page}
                      className="px-3 py-1.5 border border-slate-700 bg-presidential-800 text-slate-300 font-mono text-xs hover:border-gold-500 hover:text-white disabled:opacity-30 disabled:hover:text-slate-300 disabled:hover:border-slate-700 transition-colors uppercase font-semibold rounded-sm"
                    >
                      NEXT →
                    </button>
                  </div>
                )}
              </>
            )}
          </section>

          {/* Featured News Section */}
          <section className="border-t border-slate-800 pt-8">
            <h2 className="text-xl font-serif font-bold text-white tracking-tight mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-gold-400"></span> Featured News
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {featuredArticles.map((article) => (
                <Link
                  key={article.id}
                  href={`/articles/${article.id}`}
                  className="border border-slate-800 bg-presidential-800 p-3 group rounded-sm hover:border-gold-600/50 transition-all"
                >
                  <div className="aspect-video bg-slate-950 mb-3 overflow-hidden border border-slate-850">
                    {article.image_url && (
                      <img
                        src={article.image_url}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                      />
                    )}
                  </div>
                  <h4 className="text-xs font-serif font-bold text-slate-200 line-clamp-2 group-hover:text-gold-400 transition-colors leading-snug">
                    {article.title}
                  </h4>
                </Link>
              ))}
              {featuredArticles.length === 0 && !allLoading && (
                <div className="col-span-3 py-10 text-center font-mono text-xs text-slate-600">
                  No featured articles mapped.
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Right Sidebar */}
        <aside className="lg:col-span-4 space-y-8">
          {/* Search Widget */}
          <div className="bg-presidential-800 border border-slate-800 p-5">
            <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-3">
              System Search
            </h3>
            <form onSubmit={handleSearchSubmit} className="flex">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="I'm looking for..."
                className="bg-presidential-950 border border-slate-700/60 px-3 py-2 text-sm text-white focus:outline-none focus:border-gold-500 flex-grow rounded-l-sm font-sans"
              />
              <button
                type="submit"
                className="bg-gold-500 hover:bg-gold-400 text-presidential-950 px-4 text-xs font-mono font-bold uppercase transition-colors rounded-r-sm"
              >
                Search
              </button>
            </form>
          </div>

          {/* Newsletter Widget */}
          <div className="bg-presidential-800 border border-slate-800 p-5">
            <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">
              Get Latest News Delivered Daily!
            </h3>
            <p className="text-xs text-slate-400 mb-4 font-sans">
              We will send you breaking news right to your inbox
            </p>
            <form className="space-y-2" onSubmit={(e) => { e.preventDefault(); alert('Subscribed successfully!'); }}>
              <input
                type="email"
                placeholder="Your e-mail address"
                className="w-full bg-presidential-950 border border-slate-700/60 px-3 py-2 text-sm text-white focus:outline-none focus:border-gold-500 rounded-sm font-sans"
                required
              />
              <button 
                type="submit"
                className="w-full bg-gold-500 hover:bg-gold-400 text-presidential-950 py-2 text-xs font-mono font-bold uppercase transition-colors rounded-sm"
              >
                Subscribe
              </button>
            </form>
          </div>

          {/* Latest News Widget — updates in real-time via Echo */}
          <div className="border border-slate-800 bg-presidential-800/30 p-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <h3 className="text-xs font-mono font-bold text-gold-400 uppercase tracking-widest flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Latest News
              </h3>
              <span className="text-[9px] font-mono text-emerald-500/70 uppercase tracking-wider">● Live</span>
            </div>
            <div className="space-y-4">
              {latestArticles.map((article) => (
                <Link
                  key={article.id}
                  href={`/articles/${article.id}`}
                  className="group cursor-pointer border-b border-slate-800/60 pb-3 last:border-0 block"
                >
                  <span className="text-[9px] font-mono block mb-1 text-slate-500">
                    {article.category?.toUpperCase() || 'NEWS'} • {article.source_name || 'Dispatch'}
                  </span>
                  <p className="text-xs text-slate-300 group-hover:text-gold-400 transition-colors font-serif font-bold leading-snug">
                    {article.title}
                  </p>
                </Link>
              ))}
              {latestArticles.length === 0 && !allLoading && (
                <div className="py-4 text-center font-mono text-[10px] text-slate-600">
                  No latest dispatches logged.
                </div>
              )}
            </div>
          </div>
        </aside>
      </main>

      {/* Footer */}
     
    </>
  );
}