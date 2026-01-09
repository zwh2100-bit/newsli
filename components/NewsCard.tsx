
import React from 'react';
import { NewsItem } from '../types';

interface NewsCardProps {
  news: NewsItem;
  onClick: (news: NewsItem) => void;
  exploreText: string;
}

export const NewsCard: React.FC<NewsCardProps> = ({ news, onClick, exploreText }) => {
  const getInitials = (source: string) => source.slice(0, 2).toUpperCase();

  return (
    <div 
      onClick={() => onClick(news)}
      className="group relative flex flex-col glass rounded-2xl overflow-hidden cursor-pointer transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10"
    >
      <div className="p-6 flex flex-col h-full">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-[10px] font-bold shadow-lg">
              {getInitials(news.source)}
            </div>
            <span className="text-sm font-semibold text-slate-300 truncate max-w-[120px]">
              {news.source}
            </span>
          </div>
          <span className="text-xs text-slate-500 font-medium">
            {news.publishedAt}
          </span>
        </div>

        <h3 className="text-lg font-bold text-white mb-3 line-clamp-2 leading-snug group-hover:text-blue-400 transition-colors">
          {news.title}
        </h3>
        
        <p className="text-slate-400 text-sm line-clamp-3 mb-4 leading-relaxed">
          {news.summary}
        </p>

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/5">
          <span className="px-3 py-1 bg-white/5 rounded-full text-[10px] uppercase tracking-wider text-slate-400 font-bold border border-white/10">
            {news.category}
          </span>
          <div className="flex items-center space-x-1 text-blue-500 font-bold text-sm group-hover:translate-x-1 transition-transform">
            <span>{exploreText}</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
