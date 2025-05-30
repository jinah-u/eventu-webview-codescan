import { SearchService } from '../services/searchService';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Search } from 'types';
import searchQueryKeys from './queryKeys/searchQueryKeys';

const searchService = new SearchService();

const useGetSearchResultQuery = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (searchOptions: Search.SearchOptions) => {
      const cacheKey = ['searchResults', searchOptions];
      const cachedData = queryClient.getQueryData<any>(cacheKey);
      if (cachedData) {
        return cachedData;
      }
      const data = await searchService.getSearchResults(searchOptions);
      queryClient.setQueryData(cacheKey, data);
      return data;
    },
    onSuccess: (data, searchOptions) => {
      const cacheKey = ['searchResults', searchOptions];
      queryClient.setQueryData(cacheKey, data);

      if (searchOptions.queryType === 'endlineEvent') {
        setTimeout(() => {
          queryClient.invalidateQueries({ queryKey: cacheKey });
        }, 3600000); // 1시간
      }
    },
  });
};

//keyword로 위치 이동
const useGetRecommendKeywords = (displayDate: string) => {
  return useQuery({ ...searchQueryKeys.getRecommendKeywords(displayDate) });
};

const useGetPopularKeywords = (displayDate: string) => {
  return useQuery({ ...searchQueryKeys.getPopularKeywords(displayDate) });
};

const useGetKeywordById = (keywordId: number, enabled = true) => {
  return useQuery({ ...searchQueryKeys.getKeywordById(keywordId), enabled });
};

const useSearchQuery = {
  useGetSearchResultQuery,
  useGetRecommendKeywords,
  useGetPopularKeywords,
  useGetKeywordById,
};

export default useSearchQuery;
