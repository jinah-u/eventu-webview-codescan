import { SearchService } from '../services/searchService';
import { useMutation } from '@tanstack/react-query';
import { SearchOptions } from 'Search';

const searchService = new SearchService();

const useGetSearchResultQuery = () => {
  return useMutation({
    mutationFn: async (searchOptions: SearchOptions) =>
      await searchService.getSearchResults(searchOptions),
  });
};

const useSearchQuery = { useGetSearchResultQuery };

export default useSearchQuery;
