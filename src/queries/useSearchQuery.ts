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

const useGetRecommendKeywords = () => {
  return useQuery({ ...searchQueryKeys.getRecommendKeywords() });
};

const useGetEventApplyTypes = (keywordId?: number) => {
  return useQuery({ ...searchQueryKeys.getEventApplyTypes(keywordId) });
};

const useGetEndlineEventApplyTypes = () => {
  return useQuery({ ...searchQueryKeys.getEndlineEventApplyTypes() });
};

const useSearchQuery = {
  useGetSearchResultQuery,
  useGetRecommendKeywords,
  useGetEventApplyTypes,
  useGetEndlineEventApplyTypes,
};

export default useSearchQuery;
