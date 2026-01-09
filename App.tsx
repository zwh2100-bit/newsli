
import React, { useState, useEffect, useCallback } from 'react';
import { fetchLatestHeadlines, analyzeNewsItem } from './services/geminiService';
import { NewsItem, AIAnalysis, Language } from './types';
import { NewsCard } from './components/NewsCard';
import { AnalysisView } from './components/AnalysisView';
import { LoadingSpinner } from './components/LoadingSpinner';
import { LANGUAGES, translations, CATEGORY_MAP } from './locales';

const App: React.FC = () => {
  const [currentLang, setCurrentLang] = useState<Language>('zh-CN');
  const [newsList, setNewsList] = useState<NewsItem[]>([]);
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const categories = CATEGORY_MAP[currentLang];
  const t = translations[currentLang];

  const loadHeadlines = useCallback(async (isLoadMore = false) => {
    if (isLoadMore) {
      setLoadingMore(true);
    } else {
      setLoading(true);
      setError(null);
    }

    try {
      const existingTitles = isLoadMore ? newsList.map(n => n.title) : [];
      const headlines = await fetchLatestHeadlines(categories[activeCategoryIndex], existingTitles, currentLang);
      
      if (isLoadMore) {
        setNewsList(prev => [...prev, ...headlines]);
      } else {
        setNewsList(headlines);
      }
    } catch (err) {
      setError(t.retry);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [newsList, activeCategoryIndex, currentLang, categories, t.retry]);

  useEffect(() => {
    loadHeadlines();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentLang, activeCategoryIndex]);

  const handleNewsClick = async (news: NewsItem) => {
    setSelectedNews(news);
    setAnalysis(null);
    setAnalyzing(true);
    try {
      const aiData = await analyzeNewsItem(news, currentLang);
      setAnalysis(aiData);
    } catch (err) {
      console.error(err);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleBack = () => {
    setSelectedNews(null);
    setAnalysis(null);
  };

  return (
    <div className="min-h-screen pb-20 selection:bg-blue-500/30">
      <header className="sticky top-0 z-50 glass border-b border-white/5 shadow-2xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={handleBack}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h1 className="text-xl font-black tracking-tighter text-white">
              {t.appName.split('AI')[0]}<span className="text-blue-500">{t.appName.includes('AI') ? 'AI' : ''}</span>
            </h1>
          </div>

          <nav className="hidden md:flex items-center space-x-1">
            {categories.map((cat, idx) => (
              <button
                key={cat}
                onClick={() => setActiveCategoryIndex(idx)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeCategoryIndex === idx 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25' 
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <div className="relative group">
              <button className="flex items-center space-x-2 px-3 py-1.5 glass rounded-lg text-sm text-slate-300 hover:text-white transition-colors border border-white/5">
                <span>{LANGUAGES.find(l => l.code === currentLang)?.flag}</span>
                <span className="hidden sm:inline">{LANGUAGES.find(l => l.code === currentLang)?.label}</span>
              </button>
              <div className="absolute right-0 mt-2 w-40 glass rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 border border-white/10 overflow-hidden">
                {LANGUAGES.map(l => (
                  <button
                    key={l.code}
                    onClick={() => setCurrentLang(l.code)}
                    className="w-full flex items-center space-x-3 px-4 py-3 text-sm text-slate-400 hover:text-white hover:bg-white/5 transition-colors border-b border-white/5 last:border-b-0"
                  >
                    <span>{l.flag}</span>
                    <span>{l.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <button 
              onClick={() => loadHeadlines()}
              disabled={loading}
              className="p-2 hover:bg-white/5 rounded-full text-slate-400 hover:text-blue-400 transition-all disabled:opacity-50"
              title={t.refresh}
            >
              <svg className={`w-6 h-6 ${loading ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pt-12">
        {selectedNews ? (
          <AnalysisView 
            news={selectedNews} 
            analysis={analysis} 
            onBack={handleBack}
            isLoading={analyzing}
            t={t}
          />
        ) : (
          <>
            <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h2 className="text-4xl font-extrabold text-white mb-2 tracking-tight">
                  {t.latestIn} <span className="text-blue-500">{categories[activeCategoryIndex]}</span>
                </h2>
                <p className="text-slate-400 font-medium">{t.synced}</p>
              </div>
              
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-500 uppercase tracking-widest bg-white/5 px-4 py-2 rounded-full border border-white/5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>{t.groundingEnabled}</span>
              </div>
            </div>

            {error && (
              <div className="glass border-rose-500/30 p-8 rounded-3xl text-center">
                <p className="text-rose-400 font-medium mb-4">{error}</p>
                <button 
                  onClick={() => loadHeadlines()}
                  className="px-6 py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-full font-bold transition-all"
                >
                  {t.retry}
                </button>
              </div>
            )}

            {loading ? (
              <LoadingSpinner />
            ) : (
              <div className="space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {newsList.map((news) => (
                    <NewsCard key={news.id} news={news} onClick={handleNewsClick} exploreText={t.explore} />
                  ))}
                </div>

                {newsList.length > 0 && (
                  <div className="flex justify-center pb-10">
                    <button
                      onClick={() => loadHeadlines(true)}
                      disabled={loadingMore}
                      className="group flex items-center space-x-3 px-8 py-4 glass hover:bg-blue-600 transition-all duration-500 rounded-2xl border border-white/10 hover:border-blue-400/50 shadow-xl disabled:opacity-50"
                    >
                      {loadingMore ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                          <span className="text-white font-bold tracking-wide">{t.loadingMore}</span>
                        </>
                      ) : (
                        <>
                          <span className="text-white font-bold tracking-wide">{t.loadMore}</span>
                          <svg className="w-5 h-5 text-blue-400 group-hover:text-white group-hover:translate-y-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                          </svg>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            )}
            
            {!loading && newsList.length === 0 && !error && (
              <div className="text-center py-20 text-slate-500">
                {t.noSignals}
              </div>
            )}
          </>
        )}
      </main>

      <footer className="mt-20 py-12 border-t border-white/5 text-center px-6">
        <div className="flex flex-col items-center space-y-4 opacity-40">
          <p className="text-xs text-slate-400 font-medium">
            {t.footerTag}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
