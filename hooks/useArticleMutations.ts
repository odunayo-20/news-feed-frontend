'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  recordArticleInteraction,
  toggleArticleSave,
  addArticleComment,
} from '@/app/actions/articles';

interface InteractionData {
  action: 'view' | 'save' | 'skip' | 'share';
  read_seconds?: number;
}

interface CommentData {
  text: string;
  author?: string;
}

export function useArticleMutations(externalId: string) {
  const queryClient = useQueryClient();

  const recordInteraction = useMutation({
    mutationFn: (data: InteractionData) =>
      recordArticleInteraction(externalId, data),
  });

  const toggleSave = useMutation({
    mutationFn: (isSaved: boolean) =>
      toggleArticleSave(externalId, isSaved),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['saved-articles'] });
      queryClient.invalidateQueries({ queryKey: ['article', externalId] });
    },
  });

  const addComment = useMutation({
    mutationFn: (comment: CommentData) =>
      addArticleComment(externalId, comment),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['article-comments', externalId] });
    },
  });

  return { recordInteraction, toggleSave, addComment };
}