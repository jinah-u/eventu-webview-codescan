import { createQueryKeys } from '@lukemorales/query-key-factory';
import { SearchService } from '../../services/searchService';

const searchService = new SearchService();

const searchQueryKeys = createQueryKeys('event', {
  getRecommendKeywords: () => ({
    queryKey: ['search', 'getRecommendKeywords'],
    queryFn: async () => await searchService.getRecommendKeywords(),
  }),

  getEventApplyTypes: (keywordId?: number) => ({
    queryKey: ['search', 'getEventApplyTypes', keywordId],
    queryFn: async () => await searchService.getEventApplyTypes(keywordId),
  }),

  getEndlineEventApplyTypes: () => ({
    queryKey: ['search', 'getEndlineEventApplyTypes'],
    queryFn: async () => await searchService.getEndlineEventApplyTypes(),
  }),
});

export default searchQueryKeys;
