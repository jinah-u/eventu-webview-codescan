import { createQueryKeys } from '@lukemorales/query-key-factory';
import { SearchService } from '../../services/searchService';

const searchService = new SearchService();

const searchQueryKeys = createQueryKeys('event', {
  getRecommendKeywords: () => ({
    queryKey: ['search', 'getRecommendKeywords'],
    queryFn: async () => await searchService.getRecommendKeywords(),
  }),

  getEventApplyTypes: () => ({
    queryKey: ['search', 'getEventApplyTypes'],
    queryFn: async () => await searchService.getEventApplyTypes(),
  }),

  getEndlineEventApplyTypes: () => ({
    queryKey: ['search', 'getEndlineEventApplyTypes'],
    queryFn: async () => await searchService.getEndlineEventApplyTypes(),
  }),
});

export default searchQueryKeys;
