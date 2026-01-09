
export type Language = 'zh-CN' | 'en-US' | 'ja-JP' | 'es-ES' | 'fr-FR';

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  url: string;
  publishedAt: string;
  summary: string;
  category: string;
}

export interface AIAnalysis {
  critique: string;
  perspectives: string[];
  aiCommentary: string;
  sentiment: 'positive' | 'neutral' | 'negative' | 'controversial';
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface UIStrings {
  appName: string;
  latestIn: string;
  synced: string;
  groundingEnabled: string;
  loadMore: string;
  loadingMore: string;
  back: string;
  readOriginal: string;
  aiCritique: string;
  aiCommentary: string;
  perspectives: string;
  pulseAnalysis: string;
  logicQuotient: string;
  sentimentBias: string;
  refresh: string;
  retry: string;
  noSignals: string;
  footerTag: string;
  explore: string;
}
