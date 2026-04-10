import { useContext } from 'react';
import { FeedContext } from '../context/FeedContext';

export const useFeeds = () => {
    const context = useContext(FeedContext);
    if (!context) {
        throw new Error('useFeeds must be used within a FeedProvider');
    }
    return context;
};

