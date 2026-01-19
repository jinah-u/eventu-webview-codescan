import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { Search } from '../types';

interface SearchState {
  inputText: string;
  isResearching: boolean;
  recentKeywords: string[];
  totalBrandPrizeResults: Search.SearchKeywordResponse[];
  totalEventResults: Search.SearchEventResponse[];
  totalBrandPrizeCnt: number;
  totalEventCnt: number;
  timestamp: number;
  isLoading: boolean;
  isSearchInputFocused: boolean;
}

interface SearchAction {
  resetStates: () => void;
  readyToSearch: () => void;
  setInputText: (newText: string) => void;
  setIsResearching: (tf: boolean) => void;
  setRecentKeywords: (newRecentKeywords: string[]) => void;
  addRecentKeyword: (newKeyword: string) => void;
  deleteRecentKeyword: (deleteKeyword: string) => void;
  deleteAllRecentKeyword: () => void;
  setTotalBrandPrizeResults: (newBrandPrizes: Search.SearchKeywordResponse[]) => void;
  setTotalEventResults: (newEvents: Search.SearchEventResponse[]) => void;
  setTotalBrandPrizeCnt: (totalCnt: number) => void;
  setTotalEventCnt: (totalCnt: number) => void;
  setTimestamp: (newTime: number) => void;
  setIsLoading: (tf: boolean) => void;
  setIsSearchInputFocused: (tf: boolean) => void;
}

const recentKeywordsRecord = localStorage.getItem('recent-keywords');

const searchStore = create<SearchState & SearchAction>()(
  devtools(
    persist(
      (set, get) => ({
        resetStates: () => {
          set({
            inputText: '',
            isResearching: false,
            totalBrandPrizeResults: [],
            totalEventResults: [],
            totalBrandPrizeCnt: 0,
            totalEventCnt: 0,
            timestamp: Date.now(),
            isLoading: false,
          });
        },

        readyToSearch: () => {
          set({
            totalBrandPrizeResults: [],
            totalEventResults: [],
            totalBrandPrizeCnt: 0,
            totalEventCnt: 0,
            isLoading: true,
          });
        },

        inputText: '',
        setInputText: (newText: string) => {
          set({ inputText: newText });
        },

        isResearching: false,
        setIsResearching: (tf: boolean) => {
          set({ isResearching: tf });
        },

        recentKeywords: !!recentKeywordsRecord ? JSON.parse(recentKeywordsRecord) : [],
        setRecentKeywords: (newRecentKeywords: string[]) => {
          set({ recentKeywords: newRecentKeywords });
        },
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
        deleteRecentKeyword: (deleteKeyword: string) => {
          const newRecentKeywords: string[] = get().recentKeywords.filter(
            keyword => keyword !== deleteKeyword,
          );
          localStorage.setItem('recent-keywords', JSON.stringify(newRecentKeywords));
          set({ recentKeywords: newRecentKeywords });
        },
        deleteAllRecentKeyword: () => {
          localStorage.removeItem('recent-keywords');
          set({ recentKeywords: [] });
        },

        totalBrandPrizeResults: [],
        setTotalBrandPrizeResults: (newBrandPrizes: Search.SearchKeywordResponse[]) => {
          set({ totalBrandPrizeResults: newBrandPrizes });
        },
        totalEventResults: [],
        setTotalEventResults: (newEvents: Search.SearchEventResponse[]) => {
          set({ totalEventResults: newEvents });
        },
        totalBrandPrizeCnt: 0,
        setTotalBrandPrizeCnt: (totalCnt: number) => {
          set({ totalBrandPrizeCnt: totalCnt });
        },
        totalEventCnt: 0,
        setTotalEventCnt: (totalCnt: number) => {
          set({ totalEventCnt: totalCnt });
        },

        timestamp: Date.now(),
        setTimestamp: (newTime: number) => {
          set({ timestamp: newTime });
        },

        isLoading: false,
        setIsLoading: (tf: boolean) => {
          set({ isLoading: tf });
        },

        isSearchInputFocused: false,
        setIsSearchInputFocused: (focused: boolean) => set({ isSearchInputFocused: focused }),
      }),
      { name: 'searchStorage' },
    ),
  ),
);

export default searchStore;
