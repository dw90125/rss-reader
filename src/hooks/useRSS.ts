import { useState, useEffect } from 'react';
import axios from 'axios';
import type { RSSItem, RSSResponse } from '../types/rss';
import { useFeeds } from './useFeeds';

export const useRSS = () => {
    const { feeds } = useFeeds();
    const [items, setItems] = useState<RSSItem[]>([]);
    const [loading, setLoading] = useState<boolean>(feeds.length > 0);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const controller = new AbortController();

        if (feeds.length === 0) {
            setItems([]);
            return;
        }

        const fetchAllFeeds = async () => {
            setLoading(true);
            setError(null);
            try {
                const requests = feeds.map(url => {
                    const params = new URLSearchParams({
                        rss_url: url
                    }).toString();

                    return axios.get<RSSResponse>(
                        `https://api.rss2json.com/v1/api.json?${params}`, {
                        signal: controller.signal
                    })
                });

                const responses = await Promise.all(requests);

                const aggregatedItems = responses.flatMap(response => {
                    const data = response.data;

                    if (data.status === 'ok') {
                        return data.items.map(item => ({
                            ...item,
                            feedName: data.feed.title
                        }));
                    }
                    return [];
                });

                aggregatedItems.sort((a, b) =>
                    new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime()
                );

                setItems(aggregatedItems);
            } catch (err) {
                if (axios.isCancel(err)) {
                    console.log('Request canceled:', err.message);
                } else {
                    setError('Could not fetch one or more feeds. Check your connection.');
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchAllFeeds();

        return () => controller.abort();
    }, [feeds]);

    return { items, loading, error };
};
