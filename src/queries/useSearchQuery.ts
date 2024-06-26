import { SearchService } from '../services/searchService';
import { useMutation, useQuery } from '@tanstack/react-query';
import { SearchOptions } from 'Search';
import searchQueryKeys from './queryKeys/searchQueryKeys';

const searchService = new SearchService();

const useGetSearchResultQuery = () => {
  return useMutation({
    mutationFn: async (searchOptions: SearchOptions) =>
      await searchService.getSearchResults(searchOptions),
  });
};

//이후 전역으로 바꾸고 삭제 가능성 있음
const useGetEventApplyTypes = () => {
  return useQuery({ ...searchQueryKeys.getEventApplyTypes() });
};

//keyword로 위치 이동
const useGetRecommendKeywords = () => {
  return useQuery({ ...searchQueryKeys.getRecommendKeywords() });
};

const useGetPopularKeywords = () => {
  return useQuery({ ...searchQueryKeys.getPopularKeywords() });
};

const useGetKeywordById = (keywordId: number) => {
  return useQuery({ ...searchQueryKeys.getKeywordById(keywordId) });
};

const useSearchQuery = {
  useGetSearchResultQuery,
  useGetRecommendKeywords,
  useGetPopularKeywords,
  useGetKeywordById,
  useGetEventApplyTypes,
};

export default useSearchQuery;
