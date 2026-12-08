export type InsightSource = {
  title: string;
  url: string;
  publisher?: string;
};

export type InsightSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type InsightArticle = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  author: {
    name: string;
    url?: string;
  };
  sections: InsightSection[];
  sources: InsightSource[];
  related: string[];
};

export const insightArticles: InsightArticle[] = [];
