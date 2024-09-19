import { ReactNode } from 'react';
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import TrackingService from '../services/trackingService';

interface SearchState {
  inputText: string;
  isResearching: boolean;
  recentKeywords: string[];
}

interface SearchAction {
  addRecentKeyword: (newKeyword: string) => void;
  submitSearchWord: (searchWordParam: string, searchWord: string) => 'goNew' | 'stay';
}

const trackingService = new TrackingService();
const recentKeywordsRecord = localStorage.getItem('recent-keywords');

const searchStore = create<SearchState & SearchAction>()(
  devtools(
    persist(
      (set, get) => ({
        inputText: '',
        isResearching: false,
        recentKeywords: !!recentKeywordsRecord ? JSON.parse(recentKeywordsRecord) : [],
        addRecentKeyword: (newKeyword: string) => {
          let newRecentKeywords = [];
          if (get().recentKeywords.includes(newKeyword)) {
            newRecentKeywords = [
              newKeyword,
              ...get().recentKeywords.filter(keyword => keyword !== newKeyword),
            ];
          } else {
            newRecentKeywords = [newKeyword, ...get().recentKeywords];
          }
          localStorage.setItem('recent-keywords', JSON.stringify(newRecentKeywords.slice(0, 20)));
          set({ recentKeywords: newRecentKeywords.slice(0, 20) });
        },
        submitSearchWord: (searchWordParam: string, searchWord: string) => {
          get().addRecentKeyword(searchWord);
          set({ isResearching: false });
          trackingService.track({ searchWord: searchWord });
          return searchWordParam === searchWord ? 'goNew' : 'stay';
        },
      }),
      { name: 'searchStorage' },
    ),
  ),
);

export default searchStore;
