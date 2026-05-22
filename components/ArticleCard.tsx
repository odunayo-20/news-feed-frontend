import React from 'react';
import Link from 'next/link';
import { Article } from '@/hooks/useNews';

interface ArticleCardProps {
  article: Article;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  const categoryColor: { [key: string]: string } = {
    technology: 'bg-emerald-700 border-emerald-500',
    business: 'bg-purple-700 border-purple-500',
    science: 'bg-cyan-700 border-cyan-500',
    health: 'bg-rose-700 border-rose-500',
    entertainment: 'bg-amber-600 border-amber-500',
    default: 'bg-slate-700 border-slate-500',
  };

  const catColor = categoryColor[article.category?.toLowerCase()] || categoryColor.default;

  // Render a premium presidential style news card
  return (
    <Link 
      href={`/articles/${article.id}`}
      className="border border-slate-800 bg-presidential-800/40 p-4 flex flex-col justify-between group hover:border-gold-600/50 hover:bg-presidential-800 transition-all duration-300 rounded-sm"
    >
      <div className="space-y-4">
        {/* Article Image */}
        <div className="aspect-video bg-slate-950 overflow-hidden relative border border-slate-800">
          <span className={`absolute top-2 left-2 z-20 text-white font-mono text-[9px] font-bold uppercase px-2 py-0.5 border ${catColor}`}>
            {article.category || 'News'}
          </span>
          {article.image_url ? (
            <img
              src={article.image_url}
              alt={article.title}
              className="w-full h-full object-cover filter contrast-[1.1] transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-presidential-950 font-serif text-gold-500 text-lg">
              ★ kingnews
            </div>
          )}
        </div>

        {/* Article Info */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
            <span>{article.source_name || 'Editorial Team'}</span>
            {article.vibe_tag && (
              <span className="text-gold-400 uppercase tracking-wider">
                ● {article.vibe_tag}
              </span>
            )}
          </div>
          
          <h3 className="text-lg font-serif font-bold text-slate-100 group-hover:text-gold-400 transition-colors line-clamp-2 leading-tight">
            {article.title}
          </h3>
          
          <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
            {article.summary}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-slate-800/80 pt-3 mt-4 text-[10px] font-mono">
        <span className="text-slate-500">Sentiment: <span className={article.sentiment_score >= 0 ? 'text-emerald-400' : 'text-rose-400'}>{(article.sentiment_score * 100).toFixed(0)}%</span></span>
        <span className="text-gold-400 group-hover:translate-x-1 transition-transform">Read Report →</span>
      </div>
    </Link>
  );
};

export default ArticleCard;