import { useMutation, useQuery } from '@tanstack/react-query';
import { keywordQueryKeys } from './queryKeys';
import { KeywordService } from 'services/keywordService';

const keywordService = new KeywordService();

// queries
const useGetInterestKeywordsQuery = (enabled?: boolean) =>
  useQuery({ ...keywordQueryKeys.getInterestKeywords(), enabled });

const useGetIsInterestKeywordById = (keywordId: number) =>
  useQuery({ ...keywordQueryKeys.getIsInterestKeywordById(keywordId) });

// mutations
const useSetInterestQuery = () =>
  useMutation({
    mutationFn: async ({ keywordId, isInterest }: { keywordId: number; isInterest: boolean }) =>
      await keywordService.requestSetInterest(keywordId, isInterest),
  });

const useKeywordQuery = {
  useGetInterestKeywordsQuery,
  useGetIsInterestKeywordById,
  useSetInterestQuery,
};

export default useKeywordQuery;
