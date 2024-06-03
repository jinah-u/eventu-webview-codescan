import { createQueryKeys } from '@lukemorales/query-key-factory';
import { SearchService } from '../../services/searchService';

const searchService = new SearchService();

const searchQueryKeys = createQueryKeys('event', {
  getRecommendKeywords: () => ({
    queryKey: ['search', 'getRecommendKeywords'],
    queryFn: async () => await searchService.getRecommendKeywords(),
  }),
});

export default searchQueryKeys;
