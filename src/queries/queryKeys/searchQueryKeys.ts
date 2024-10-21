import { createQueryKeys } from '@lukemorales/query-key-factory';
import { SearchService } from '../../services/searchService';

const searchService = new SearchService();

const searchQueryKeys = createQueryKeys('event', {
  getRecommendKeywords: (displayDate: string) => ({
    queryKey: ['search', 'getRecommendKeywords', displayDate],
    queryFn: async () => await searchService.getRecommendKeywords(displayDate),
  }),

  getPopularKeywords: (displayDate: string) => ({
    queryKey: ['search', 'getPopularKeywords', displayDate],
    queryFn: async () => await searchService.getPopularKeywords(displayDate),
  }),

  getKeywordById: (keywordId: number) => ({
    queryKey: ['search', 'getKeywordById', keywordId],
    queryFn: async () => await searchService.getKeywordById(keywordId),
  }),
});

export default searchQueryKeys;
