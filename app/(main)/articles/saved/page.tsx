'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSavedArticles } from '@/hooks/useNews';
import ArticleCard from '@/components/ArticleCard';

export default function SavedArticlesPage() {
  const { data: articles, isLoading, error } = useSavedArticles();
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
          <div className="border-b border-gold-600/30 pb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-2">
                Saved Briefings
              </h1>
              <p className="text-sm font-mono text-gold-400">Archived intelligence reports and analysis logs</p>
            </div>
            <span className="text-xs font-mono text-slate-500">
              Total Saved: {articles?.length || 0}
            </span>
          </div>

          {isLoading ? (
            <div className="text-center py-20 bg-presidential-800 border border-slate-800">
              <p className="text-slate-400 font-mono text-sm animate-pulse">Decrypting archival storage...</p>
            </div>
          ) : error ? (
            <div className="text-center py-20 bg-presidential-800 border border-slate-800">
              <p className="text-red-400 font-mono text-sm">⚠️ Failure to retrieve archival data.</p>
            </div>
          ) : !articles || articles.length === 0 ? (
            <div className="text-center py-20 bg-presidential-800 border border-slate-800 space-y-4">
              <p className="text-slate-500 font-mono text-sm">No saved articles found in your secure profile.</p>
              <Link
                href="/feed"
                className="inline-block bg-gold-500 hover:bg-gold-400 text-presidential-950 px-6 py-2.5 text-xs font-mono font-bold uppercase transition-colors"
              >
                Browse Intelligence Feed
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
     
    </>
  );
}
