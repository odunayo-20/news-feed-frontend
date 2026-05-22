'use server';

import { apiFetchClient } from '@/lib/apiClient';

export async function fetchArticleDetails(externalId: string) {
  try {
    const response = await apiFetchClient<{ data: any }>(`/articles/${externalId}`);
    return response.data;
  } catch (error) {
    console.error('Failed to fetch article:', error);
    throw error;
  }
}

export async function recordArticleInteraction(
  externalId: string,
  data: {
    action: 'view' | 'save' | 'skip' | 'share';
    read_seconds?: number;
  }
) {
  try {
    const response = await apiFetchClient(`/articles/${externalId}/interact`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return response;
  } catch (error) {
    console.error('Failed to record interaction:', error);
    throw error;
  }
}

export async function toggleArticleSave(externalId: string, isSaved: boolean) {
  try {
    const response = await apiFetchClient(`/articles/${externalId}/save`, {
      method: isSaved ? 'DELETE' : 'POST',
    });
    return response;
  } catch (error) {
    console.error('Failed to toggle save:', error);
    throw error;
  }
}

export async function addArticleComment(
  externalId: string,
  comment: {
    text: string;
    author?: string;
  }
) {
  try {
    const response = await apiFetchClient(`/articles/${externalId}/comments`, {
      method: 'POST',
      body: JSON.stringify(comment),
    });
    return response;
  } catch (error) {
    console.error('Failed to add comment:', error);
    throw error;
  }
}

export async function fetchArticleComments(externalId: string) {
  try {
    const response = await apiFetchClient<{ data: any[] }>(`/articles/${externalId}/comments`);
    return response.data;
  } catch (error) {
    console.error('Failed to fetch comments:', error);
    throw error;
  }
}
