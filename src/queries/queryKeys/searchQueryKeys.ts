import { createQueryKeys } from '@lukemorales/query-key-factory';
import { SearchService } from '../../services/searchService';

const searchService = new SearchService();

const searchQueryKeys = createQueryKeys('event', {
  getRecommendKeywords: () => ({
    queryKey: ['search', 'getRecommendKeywords'],
    queryFn: async () => await searchService.getRecommendKeywords(),
  }),

  getPopularKeywords: () => ({
    queryKey: ['search', 'getPopularKeywords'],
    queryFn: async () => await searchService.getPopularKeywords(),
  }),

  getKeywordById: (keywordId: number) => ({
    queryKey: ['search', 'getKeywordById', keywordId],
    queryFn: async () => await searchService.getKeywordById(keywordId),
  }),

  getEventApplyTypes: () => ({
    queryKey: ['search', 'getEventApplyTypes'],
    queryFn: async () => await searchService.getEventApplyTypes(),
  }),
});

export default searchQueryKeys;
