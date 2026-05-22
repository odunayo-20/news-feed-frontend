'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useFeed, Article } from '@/hooks/useNews';
import { useEchoChannel } from '@/hooks/useEchoChannel';
import ArticleCard from '@/components/ArticleCard';

export default function FeedPage() {
  const { data: initialArticles, isLoading, error } = useFeed();
  const [articles, setArticles] = useState<Article[]>([]);
  const [newCount, setNewCount] = useState(0);

  // Sync initial articles from React Query into local state once loaded
  useEffect(() => {
    if (initialArticles?.data) {
      setArticles(initialArticles.data);
    }
  }, [initialArticles]);

  // Real-time: prepend new articles as they are classified
  const handleNewArticle = useCallback((article: Article) => {
    setArticles((prev) => {
      if (prev.some((a) => a.id === article.id)) return prev;
      return [article, ...prev];
    });
    setNewCount((c) => c + 1);
  }, []);

  useEchoChannel(handleNewArticle);

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-serif font-bold mb-8 text-white tracking-tight">
          Your Personalized Vibe Feed
        </h1>
        <div className="py-20 text-center bg-presidential-800 border border-slate-800 rounded-sm">
          <span className="text-sm font-mono text-slate-400 animate-pulse">
            Decrypting primary briefing streams...
          </span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-serif font-bold mb-8 text-white tracking-tight">
          Your Personalized Vibe Feed
        </h1>
        <div className="py-20 text-center bg-presidential-800 border border-red-900/50 rounded-sm">
          <span className="text-sm font-mono text-red-400">
            Error fetching personalized briefing streams.
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-8">
        <h1 className="text-3xl font-serif font-bold text-white tracking-tight flex items-center gap-3">
          <span className="w-2.5 h-2.5 bg-gold-400" />
          Your Personalized Vibe Feed
        </h1>
        <div className="flex items-center gap-3">
          {newCount > 0 && (
            <span className="text-[10px] font-mono bg-gold-500/20 text-gold-400 border border-gold-500/30 px-2 py-0.5 rounded-sm uppercase tracking-wider">
              +{newCount} new
            </span>
          )}
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-mono text-slate-400 uppercase">Live</span>
        </div>
      </div>

      {articles.length === 0 ? (
        <div className="py-20 text-center bg-presidential-800 border border-slate-800 rounded-sm">
          <span className="text-sm font-mono text-slate-500">
            No matching briefs logged in your feed yet.
          </span>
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