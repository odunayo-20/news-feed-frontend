'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { fetchArticleDetails } from '@/app/actions/articles';
import { useArticleMutations } from '@/hooks/useArticleMutations';
import Link from 'next/link';

export default function ArticleDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const articleId = id as string; // Keep as string for external_id
  const startTime = useRef<number>(Date.now());
  const [liveTime, setLiveTime] = useState('--:--:-- EST');
  const [comments, setComments] = useState<Array<{ author: string; timestamp: string; text: string }>>([
    {
      author: 'Node_User_771',
      timestamp: '10 mins ago',
      text: 'The assessment of the 2009 stimulus package execution here is spot on. Sluggish deployment cost months of vital momentum.',
    },
  ]);
  const [commentText, setCommentText] = useState('');

  // Fetch article details using server action
  const { data: article, isLoading } = useQuery({
    queryKey: ['article', articleId],
    queryFn: () => fetchArticleDetails(articleId),
    enabled: !!articleId, // Only run query if articleId exists
  });

  const { recordInteraction, toggleSave } = useArticleMutations(articleId);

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

  // Track reading time
  useEffect(() => {
    startTime.current = Date.now();

    return () => {
      const readSeconds = Math.round((Date.now() - startTime.current) / 1000);
      if (readSeconds > 3 && articleId) {
        const url = `/api/proxy?endpoint=/articles/${articleId}/interact`;
        const payload = JSON.stringify({ action: 'view', read_seconds: readSeconds });
        navigator.sendBeacon(url, payload);
      }
    };
  }, [articleId]);

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const newComment = {
      author: 'Anonymous_Patriot',
      timestamp: 'Just Now',
      text: commentText,
    };
    setComments([newComment, ...comments]);
    setCommentText('');
  };

  if (isLoading) {
    return (
      <div className="bg-presidential-900 text-slate-200 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-400">Loading article...</p>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="bg-presidential-900 text-slate-200 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-400">Article not found</p>
        </div>
      </div>
    );
  }

  const categoryColor: { [key: string]: string } = {
    technology: 'bg-emerald-700 border-emerald-500',
    business: 'bg-purple-700 border-purple-500',
    science: 'bg-cyan-700 border-cyan-500',
    health: 'bg-rose-700 border-rose-500',
    entertainment: 'bg-amber-600 border-amber-500',
    default: 'bg-slate-700 border-slate-500',
  };

  const catColor = categoryColor[article.category?.toLowerCase()] || categoryColor.default;

  return (
    <>

      {/* Header */}


      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Article Content */}
        <article className="lg:col-span-8 bg-presidential-800 border border-slate-800 p-6 md:p-10 space-y-8">
          {/* Article Header */}
          <header className="border-b border-slate-700 pb-6">
            <div className="flex items-center gap-3 mb-4 text-xs font-mono">
              <span className={`${catColor} text-white font-bold tracking-widest uppercase px-2 py-0.5 border`}>
                {article.category || 'News'}
              </span>
              <span className="text-slate-400">Published: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-serif font-bold text-white leading-tight mb-4">
              {article.title}
            </h1>

            <div className="flex items-center gap-3 pt-2">
              <div className="w-10 h-10 rounded-full bg-slate-700 overflow-hidden border border-gold-500">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
                  alt="Author"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-bold text-white">{article.author || 'Editorial Team'}</p>
                <p className="text-[11px] font-mono text-gold-400">{article.source_name || 'Senior Correspondent'}</p>
              </div>
            </div>
          </header>

          {/* Featured Image */}
          {article.image_url && (
            <figure className="border border-slate-700/60 bg-slate-950 overflow-hidden">
              <img src={article.image_url} alt={article.title} className="w-full h-auto object-cover" />
              <figcaption className="p-3 bg-presidential-950 text-xs font-mono text-slate-500 border-t border-slate-800">
                {article.title}
              </figcaption>
            </figure>
          )}

          {/* Article Content */}
          <div className="prose prose-invert max-w-none text-slate-300 text-base md:text-lg leading-relaxed font-sans space-y-6">
            {article.summary && (
              <blockquote className="border-l-2 border-gold-500 bg-presidential-950 p-6 italic font-serif text-xl text-slate-200 my-8">
                {article.summary}
              </blockquote>
            )}
            <p>{article.content || article.description || 'Article content would be displayed here.'}</p>
          </div>

          <div>
            <a href={article.url} target='_blank'>Read More</a>
          </div>

          {/* Tags and Share */}
          <div className="border-t border-slate-700 pt-6 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
            <div className="flex gap-2">
              <span className="bg-presidential-950 px-2 py-1 text-slate-400 border border-slate-800">#{article.category}</span>
              <span className="bg-presidential-950 px-2 py-1 text-slate-400 border border-slate-800">#IntelligenceReport</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <span>Share:</span>
              <button
                onClick={() => recordInteraction.mutate({ action: 'share' })}
                className="text-gold-400 hover:underline"
              >
                [Copy Link]
              </button>
            </div>
          </div>

          {/* Comments Section */}
          <section className="border-t border-slate-700 pt-8 space-y-6">
            <h3 className="text-lg font-serif font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 bg-gold-400"></span> Public Commentary Log
            </h3>

            <form onSubmit={handleCommentSubmit} className="space-y-3 bg-presidential-950 p-4 border border-slate-800">
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
                Submit Briefing Response
              </label>
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                rows={3}
                placeholder="Enter encrypted comment text..."
                className="w-full bg-presidential-900 border border-slate-700/60 px-3 py-2 text-sm text-white focus:outline-none focus:border-gold-500 rounded-sm"
                required
              />
              <button
                type="submit"
                className="bg-gold-500 hover:bg-gold-400 text-presidential-950 px-4 py-2 text-xs font-mono font-bold uppercase transition-colors"
              >
                Post Dispatch
              </button>
            </form>

            <div className="space-y-4">
              {comments.map((comment, idx) => (
                <div key={idx} className="p-4 border border-slate-800 bg-presidential-950/40 font-mono text-xs">
                  <div className="flex justify-between text-gold-400 font-bold mb-1">
                    <span>{comment.author}</span>
                    <span className="text-slate-500">{comment.timestamp}</span>
                  </div>
                  <p className="text-slate-300 font-sans text-sm">{comment.text}</p>
                </div>
              ))}
            </div>
          </section>
        </article>

        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-8">
          {/* Related Articles */}
          <div className="bg-presidential-800 border border-slate-800 p-5">
            <h3 className="text-xs font-mono font-bold text-gold-400 uppercase tracking-widest border-b border-slate-700 pb-2 mb-4">
              Related Intelligence
            </h3>
            <div className="space-y-4">
              <a href="#" className="block group">
                <span className="text-[10px] font-mono text-slate-500 block">POLITICS • 3h ago</span>
                <h4 className="text-sm font-serif font-bold text-slate-200 group-hover:text-gold-400 transition-colors">
                  Iran nuclear deal makes country so much richer
                </h4>
              </a>
              <a href="#" className="block group">
                <span className="text-[10px] font-mono text-slate-500 block">BUSINESS • 5h ago</span>
                <h4 className="text-sm font-serif font-bold text-slate-200 group-hover:text-gold-400 transition-colors">
                  Among 1M refugees, Berlin accepted ISIS terrorists
                </h4>
              </a>
            </div>
          </div>

          {/* Search Widget */}
          <div className="bg-presidential-800 border border-slate-800 p-5">
            <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-3">
              System Search
            </h3>
            <form className="flex">
              <input
                type="text"
                placeholder="I'm looking for..."
                className="bg-presidential-950 border border-slate-700/60 px-3 py-2 text-sm text-white focus:outline-none focus:border-gold-500 flex-grow rounded-l-sm"
              />
              <button
                type="submit"
                className="bg-gold-500 hover:bg-gold-400 text-presidential-950 px-4 text-xs font-mono font-bold uppercase transition-colors rounded-r-sm"
              >
                Go
              </button>
            </form>
          </div>

          {/* Save Article Button */}
          <div className="bg-presidential-800 border border-slate-800 p-5">
            <button
              onClick={() => toggleSave.mutate(article?.is_saved)}
              className="w-full bg-gold-500 hover:bg-gold-400 text-presidential-950 px-4 py-3 text-xs font-mono font-bold uppercase transition-colors rounded-sm"
            >
              {article?.is_saved ? '★ Saved' : '☆ Save Article'}
            </button>
          </div>
        </aside>
      </main>

      {/* Footer */}

    </>
  );
}