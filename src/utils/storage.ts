const FEED_KEY = 'rss_reader_feeds';

// Default feeds if the user has none saved
const DEFAULT_FEEDS = [
    'http://feeds.bbci.co.uk/news/rss.xml'
];

export const getSavedFeeds = (): string[] => {
    const saved = localStorage.getItem(FEED_KEY);

    if (saved === null) {
        // let's start them with something fun!
        return DEFAULT_FEEDS
    }

    try {
        return JSON.parse(saved);
    } catch {
        return [];
    }
};

export const saveFeeds = (feeds: string[]): void => {
    localStorage.setItem(FEED_KEY, JSON.stringify(feeds));
};
