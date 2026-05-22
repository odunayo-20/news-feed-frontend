'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useSearchArticles } from '@/hooks/useNews';
import ArticleCard from '@/components/ArticleCard';

function SearchResults() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  
  const { data: articles, isLoading, error } = useSearchArticles(initialQuery);

  useEffect(() => {
    setSearchQuery(initialQuery);
  }, [initialQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="space-y-8">
      {/* Search Input Widget */}
      <div className="bg-presidential-800 border border-slate-800 p-6 md:p-8">
        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Enter search keywords (e.g. politics, Clippers, deal)..."
            className="bg-presidential-950 border border-slate-700/60 px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-500 flex-grow rounded-sm font-sans"
          />
          <button
            type="submit"
            className="bg-gold-500 hover:bg-gold-400 text-presidential-950 px-6 py-3 text-xs font-mono font-bold uppercase tracking-wider transition-colors rounded-sm"
          >
            Search
          </button>
        </form>
      </div>

      {/* Results Section */}
      <div className="border-b border-gold-600/30 pb-4 flex justify-between items-center">
        <h2 className="text-xl font-serif font-bold text-white flex items-center gap-2">
          <span className="w-2 h-2 bg-gold-400"></span> Search Results
        </h2>
        {initialQuery && (
          <span className="text-xs font-mono text-slate-400">
            Query: <span className="text-gold-400">"{initialQuery}"</span> ({articles?.length || 0} found)
          </span>
        )}
      </div>

      {isLoading ? (
        <div className="text-center py-20 bg-presidential-800 border border-slate-800">
          <p className="text-slate-400 font-mono text-sm animate-pulse">Running system-wide search query...</p>
        </div>
      ) : error ? (
        <div className="text-center py-20 bg-presidential-800 border border-slate-800">
          <p className="text-red-400 font-mono text-sm">⚠️ Failed to connect to index query service.</p>
        </div>
      ) : !initialQuery ? (
        <div className="text-center py-20 bg-presidential-800 border border-slate-800">
          <p className="text-slate-500 font-mono text-sm">Enter search parameters above to retrieve briefs.</p>
        </div>
      ) : !articles || articles.length === 0 ? (
        <div className="text-center py-20 bg-presidential-800 border border-slate-800">
          <p className="text-slate-500 font-mono text-sm">No articles matched your intelligence request.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  const [liveTime, setLiveTime] = useState('--:--:-- EST');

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

  return (
    <div className="bg-presidential-900 text-slate-200 font-sans antialiased min-h-screen">
      {/* Official Portal Banner */}
      <div className="bg-gold-500 text-presidential-950 text-[10px] font-mono font-bold tracking-[0.3em] uppercase py-2 text-center border-b border-gold-600">
        ★ OFFICIAL PORTAL • CENTRAL INTELLIGENCE INDEX SEARCH ★
      </div>

      {/* Header */}
      <header className="border-b border-gold-600/50 bg-presidential-800 sticky top-0 z-50 shadow-xl">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="w-10 h-10 border border-gold-500 rounded-full flex items-center justify-center text-gold-500 font-serif text-lg font-bold bg-presidential-950 hover:bg-gold-500 hover:text-presidential-950 transition-colors"
            >
              ←
            </Link>
            <div>
              <span className="text-2xl font-serif font-bold tracking-tight text-white">
                king<span className="text-gold-400 font-normal">news</span>
              </span>
            </div>
          </div>

          <nav className="hidden lg:flex space-x-6 text-xs font-mono font-semibold uppercase tracking-wider text-slate-300">
            <Link href="/" className="hover:text-gold-400 transition-colors">
              Home
            </Link>
            <Link href="/feed" className="hover:text-gold-400 transition-colors">
              Feed
            </Link>
            <Link href="/preferences" className="hover:text-gold-400 transition-colors">
              Preferences
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <span className="text-xs font-mono text-slate-400 hidden sm:inline-block">
              {liveTime}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Page Title */}
          <div className="border-b border-gold-600/30 pb-6">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-2">
              System Search
            </h1>
            <p className="text-sm font-mono text-gold-400">Query the archived repository logs</p>
          </div>

          <Suspense fallback={
            <div className="text-center py-20 bg-presidential-800 border border-slate-800">
              <p className="text-slate-400 font-mono text-sm animate-pulse">Initializing search parameters...</p>
            </div>
          }>
            <SearchResults />
          </Suspense>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-presidential-950 border-t-2 border-gold-500 mt-20 text-slate-400 font-mono text-xs">
        <div className="container mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <span className="text-xl font-serif font-bold tracking-tight text-white block">
              king<span className="text-gold-400 font-normal">news</span>
            </span>
            <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
              Authoritative global intelligence analysis network.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">
              System Map
            </h4>
            <ul className="space-y-2 text-[11px]">
              <li>
                <Link href="/" className="hover:text-gold-400 transition-colors">
                  / Frontpage_Index
                </Link>
              </li>
              <li>
                <Link href="/feed" className="hover:text-gold-400 transition-colors">
                  / Intelligence_Feed
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">
              Secure
            </h4>
            <ul className="space-y-2 text-[11px]">
              <li>
                <Link href="/preferences" className="hover:text-gold-400 transition-colors">
                  / Preferences
                </Link>
              </li>
              <li>
                <Link href="/articles/saved" className="hover:text-gold-400 transition-colors">
                  / Saved_Briefings
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider text-[11px]">
              Premium
            </h4>
            <button className="w-full mt-2 bg-gold-500 hover:bg-gold-400 text-presidential-950 py-1.5 text-[10px] font-bold uppercase transition-colors">
              Upgrade Clearance
            </button>
          </div>
        </div>
        <div className="border-t border-slate-900 bg-presidential-950 py-4 text-center text-[10px] text-slate-600">
          &copy; 2026 KINGNEWS MEDIA NETWORK. SEARCH ENGINES ONLINE.
        </div>
      </footer>
    </div>
  );
}
