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
    <>

      {/* Header */}
      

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
     
    </>
  );
}
