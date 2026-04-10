export interface RSSFeed {
    url: string;
    title: string;
    link: string;
    author: string;
    description: string;
    image: string;
}

export interface RSSItem {
    title: string;
    pubDate: string;
    link: string;
    guid: string;
    author: string;
    thumbnail: string;
    description: string;
    content: string;
    feedName?: string;
}

export interface RSSResponse {
    status: string;
    feed: RSSFeed;
    items: RSSItem[];
}
