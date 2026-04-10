import React, { useState, useEffect } from "react";
import { FeedContext } from "./FeedContext";
import { getSavedFeeds, saveFeeds } from "../utils/storage";

export const FeedProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [feeds, setFeeds] = useState<string[]>(() => getSavedFeeds());

  useEffect(() => {
    saveFeeds(feeds);
  }, [feeds]);

  const addFeed = (url: string) => {
    if (!feeds.includes(url)) {
      setFeeds([...feeds, url]);
    }
  };

  const removeFeed = (url: string) => {
    setFeeds(feeds.filter((f) => f !== url));
  };

  return (
    <FeedContext.Provider value={{ feeds, addFeed, removeFeed }}>
      {children}
    </FeedContext.Provider>
  );
};
