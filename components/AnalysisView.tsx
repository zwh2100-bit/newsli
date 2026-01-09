
import React from 'react';
import { NewsItem, AIAnalysis, UIStrings } from '../types';

interface AnalysisViewProps {
  news: NewsItem;
  analysis: AIAnalysis | null;
  onBack: () => void;
  isLoading: boolean;
  t: UIStrings;
}

export const AnalysisView: React.FC<AnalysisViewProps> = ({ news, analysis, onBack, isLoading, t }) => {
  const getSentimentStyles = (sentiment: string = 'neutral') => {
    switch (sentiment) {
      case 'positive': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'negative': return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      case 'controversial': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      default: return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={onBack}
        className="flex items-center space-x-2 text-slate-400 hover:text-white mb-8 transition-colors group"
      >
        <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        <span className="font-medium">{t.back}</span>
      </button>

      <div className="space-y-8">
        <section className="glass rounded-3xl p-8 border-l-4 border-blue-500 shadow-xl">
          <div className="flex flex-wrap items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-blue-600 rounded-lg text-xs font-bold uppercase tracking-widest">{news.source}</span>
            <span className="text-slate-400 text-sm">{news.publishedAt}</span>
            {analysis && (
              <span className={`px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-widest border ${getSentimentStyles(analysis.sentiment)}`}>
                {analysis.sentiment}
              </span>
            )}
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-6 leading-tight">
            {news.title}
          </h1>
          <a 
            href={news.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 text-blue-400 hover:text-blue-300 font-semibold underline underline-offset-4 decoration-blue-500/30"
          >
            <span>{t.readOriginal}</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            <section className="glass rounded-3xl p-8 shadow-xl relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                 <svg className="w-24 h-24 text-blue-500" fill="currentColor" viewBox="0 0 24 24"><path d="M21 16.5C21 16.88 20.79 17.21 20.47 17.38L12.57 21.82C12.41 21.94 12.21 22 12 22C11.79 22 11.59 21.94 11.43 21.82L3.53 17.38C3.21 17.21 3 16.88 3 16.5V7.5C3 7.12 3.21 6.79 3.53 6.62L11.43 2.18C11.59 2.06 11.79 2 12 2C12.21 2 12.41 2.06 12.57 2.18L20.47 6.62C20.79 6.79 21 7.12 21 7.5V16.5Z"/></svg>
               </div>
               
               <h2 className="text-xl font-bold text-blue-400 mb-6 flex items-center space-x-2">
                 <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                 <span>{t.aiCritique}</span>
               </h2>
               
               {isLoading ? (
                 <div className="animate-pulse space-y-4">
                   <div className="h-4 bg-white/10 rounded w-3/4"></div>
                   <div className="h-4 bg-white/10 rounded w-full"></div>
                   <div className="h-4 bg-white/10 rounded w-5/6"></div>
                 </div>
               ) : (
                 <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed whitespace-pre-line">
                   {analysis?.critique}
                 </div>
               )}
            </section>

            <section className="glass rounded-3xl p-8 border-t-4 border-indigo-500 shadow-xl">
              <h2 className="text-xl font-bold text-indigo-400 mb-6 flex items-center space-x-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" /></svg>
                <span>{t.aiCommentary}</span>
              </h2>
              {isLoading ? (
                <div className="animate-pulse h-20 bg-white/10 rounded"></div>
              ) : (
                <div className="p-6 bg-indigo-500/10 rounded-2xl border border-indigo-500/20 italic text-slate-200 shadow-inner">
                  "{analysis?.aiCommentary}"
                </div>
              )}
            </section>
          </div>

          <aside className="space-y-8">
            <section className="glass rounded-3xl p-6 shadow-xl">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">{t.perspectives}</h3>
              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map(i => <div key={i} className="h-8 bg-white/10 rounded"></div>)}
                </div>
              ) : (
                <div className="space-y-4">
                  {analysis?.perspectives.map((p, idx) => (
                    <div key={idx} className="flex items-start space-x-3 text-sm text-slate-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="glass rounded-3xl p-6 shadow-xl bg-gradient-to-br from-blue-600/20 to-indigo-600/20">
              <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-4">{t.pulseAnalysis}</h3>
              <div className="space-y-4">
                <div className="flex justify-between text-xs font-medium text-slate-300">
                  <span>{t.logicQuotient}</span>
                  <span>94%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-1.5">
                  <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '94%' }}></div>
                </div>
                <div className="flex justify-between text-xs font-medium text-slate-300">
                  <span>{t.sentimentBias}</span>
                  <span className="capitalize">{analysis?.sentiment || 'Neutral'}</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-1.5">
                  <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
};
