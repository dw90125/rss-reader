import { createContext } from "react";

export interface FeedContextType {
    feeds: string[];
    addFeed: (url: string) => void;
    removeFeed: (url: string) => void;
}

export const FeedContext = createContext<FeedContextType | undefined>(
    undefined,
);
