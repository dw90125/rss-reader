import { useState, useEffect } from 'react';
import axios from 'axios';
import type { RSSItem, RSSResponse } from '../types/rss';
import { useFeeds } from './useFeeds';

export const useRSS = () => {
    const { feeds } = useFeeds();
    const [items, setItems] = useState<RSSItem[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    /*
    useEffect(() => {
        if (!url) return;

        const fetchFeed = async () => {
            setLoading(true);
            setError(null);
            try {
                const response = await axios.get<RSSResponse>(
                    `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(url)}`
                );

                if (response.data.status === 'ok') {
                    setItems(response.data.items);
                } else {
                    setError('Failed to parse RSS feed.');
                }
            } catch (err) {
                setError('Could not fetch the feed. Check the URL or your connection.');
            } finally {
                setLoading(false);
            }
        };

        fetchFeed();
    }, [url]);
    */

    useEffect(() => {
        if (feeds.length === 0) {
            setItems([]);
            return;
        }

        const fetchAllFeeds = async () => {
            setLoading(true);
            setError(null);
            try {
                const requests = feeds.map(url =>
                    axios.get<RSSResponse>(
                        `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(url)}`
                    )
                );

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
            } catch {
                setError('Could not fetch one or more feeds. Check your connection.');
            } finally {
                setLoading(false);
            }
        };

        fetchAllFeeds();
    }, [feeds]);

    return { items, loading, error };
};
