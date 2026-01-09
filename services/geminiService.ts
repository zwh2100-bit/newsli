
import { GoogleGenAI, Type } from "@google/genai";
import { NewsItem, AIAnalysis, Language } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const fetchLatestHeadlines = async (
  category: string = "Global News", 
  excludeTitles: string[] = [],
  language: Language = 'zh-CN'
): Promise<NewsItem[]> => {
  const model = "gemini-3-flash-preview";
  
  const excludeContext = excludeTitles.length > 0 
    ? `\nIMPORTANT: Do NOT include these news items: ${excludeTitles.slice(0, 10).join(', ')}.`
    : "";

  const prompt = `Find the 6 most recent and significant ${category} headlines. ${excludeContext}
  Respond in the language associated with code: ${language}.
  For each news item, provide:
  - title (The full headline in ${language})
  - source (The news outlet name)
  - url (A direct link to the article)
  - publishedAt (Approximate time ago in ${language}, e.g., "2 hours ago")
  - summary (A one-sentence hook in ${language})
  - category (The broad topic in ${language})
  
  Return the result in a valid JSON array format.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              source: { type: Type.STRING },
              url: { type: Type.STRING },
              publishedAt: { type: Type.STRING },
              summary: { type: Type.STRING },
              category: { type: Type.STRING },
            },
            required: ["title", "source", "url", "publishedAt", "summary", "category"]
          }
        }
      }
    });

    const results = JSON.parse(response.text || "[]");
    return results.map((item: any, index: number) => ({
      ...item,
      id: `news-${Date.now()}-${index}-${Math.random().toString(36).substr(2, 9)}`
    }));
  } catch (error) {
    console.error("Error fetching headlines:", error);
    return [];
  }
};

export const analyzeNewsItem = async (news: NewsItem, language: Language = 'zh-CN'): Promise<AIAnalysis> => {
  const model = "gemini-3-flash-preview";
  
  const prompt = `Deeply analyze this news item: "${news.title}" from source "${news.source}". 
  Provide the response in the language: ${language}.
  Provide a detailed critique, different viewpoints (perspectives), and a provocative AI commentary.
  
  Format the response exactly like this:
  Critique: [A 2-3 paragraph objective analysis and critical assessment in ${language}]
  Perspectives:
  - [Perspective 1 in ${language}]
  - [Perspective 2 in ${language}]
  Commentary: [A subjective, witty, or insightful AI commentary in ${language}]
  Sentiment: [positive | neutral | negative | controversial]`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      }
    });

    const text = response.text || "";
    
    const critiqueMatch = text.match(/Critique:\s*([\s\S]*?)(?=Perspectives:|$)/i);
    const perspectivesMatch = text.match(/Perspectives:\s*([\s\S]*?)(?=Commentary:|$)/i);
    const commentaryMatch = text.match(/Commentary:\s*([\s\S]*?)(?=Sentiment:|$)/i);
    const sentimentMatch = text.match(/Sentiment:\s*(positive|neutral|negative|controversial)/i);

    return {
      critique: critiqueMatch ? critiqueMatch[1].trim() : "Analysis pending...",
      perspectives: perspectivesMatch 
        ? perspectivesMatch[1].trim().split('\n').map(p => p.replace(/^-\s*/, '').trim()).filter(Boolean)
        : ["Diverse viewpoints unavailable"],
      aiCommentary: commentaryMatch ? commentaryMatch[1].trim() : "Thinking...",
      sentiment: (sentimentMatch ? sentimentMatch[1].toLowerCase() : "neutral") as any
    };
  } catch (error) {
    console.error("Error analyzing news:", error);
    throw error;
  }
};
