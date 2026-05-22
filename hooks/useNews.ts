'use client';

import { useQuery } from '@tanstack/react-query';
import { apiFetchClient } from '../lib/apiClient';

export interface Article {
  id: number;
  title: string;
  summary: string;
  url: string;
  image_url: string;
  source_name: string;
  category: string;
  vibe_tag: string;
  sentiment_score: number;
  is_saved?: boolean;
  content?: string;
  author?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta?: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    vibe_profile?: string;
    vibe_intensity?: number;
  };
  links?: {
    next: string | null;
    prev: string | null;
  };
}

async function getFeed(page: number = 1) {
  const res = await apiFetchClient<PaginatedResponse<Article>>(`/feed?page=${page}`);
  return res;
}

export function useFeed(page: number = 1) {
  return useQuery({
    queryKey: ['feed', page],
    queryFn: () => getFeed(page),
  });
}

async function getArticles(category?: string, page: number = 1) {
  const params = new URLSearchParams();
  if (category && category !== 'all') {
    params.append('filter[category]', category.toLowerCase());
  }
  params.append('page', page.toString());
  
  const res = await apiFetchClient<PaginatedResponse<Article>>(`/articles?${params.toString()}`);
  return res;
}

export function useArticles(category?: string, page: number = 1) {
  return useQuery({
    queryKey: ['articles', category, page],
    queryFn: () => getArticles(category, page),
  });
}

async function getSavedArticles() {
  const res = await apiFetchClient<{ data: Article[] }>('/articles/saved');
  return res.data;
}

export function useSavedArticles() {
  return useQuery({
    queryKey: ['saved-articles'],
    queryFn: getSavedArticles,
  });
}

async function searchArticles(query: string) {
  const res = await apiFetchClient<{ data: Article[] }>(`/articles/search?q=${encodeURIComponent(query)}`);
  return res.data;
}

export function useSearchArticles(query: string) {
  return useQuery({
    queryKey: ['search-articles', query],
    queryFn: () => searchArticles(query),
    enabled: !!query,
  });
}