'use client';

import { useEffect } from 'react';
import { getEcho } from '@/lib/echo';
import { Article } from '@/hooks/useNews';

/**
 * Subscribes to the public 'news-feed' Echo channel and calls
 * onNewArticle whenever a new article.classified event arrives.
 * Cleans up the listener automatically on unmount.
 */
export function useEchoChannel(onNewArticle: (article: Article) => void) {
    useEffect(() => {
        const echo = getEcho();
        if (!echo) return;

        const channel = echo
            .channel('news-feed')
            .listen('.article.classified', (data: { article: Article }) => {
                if (data?.article) {
                    onNewArticle(data.article);
                }
            });

        return () => {
            channel.stopListening('.article.classified');
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
}
