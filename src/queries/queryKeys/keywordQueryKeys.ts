import { createQueryKeys } from '@lukemorales/query-key-factory';
import { KeywordService } from 'services/keywordService';

const keywordService = new KeywordService();

const keywordQueryKeys = createQueryKeys('keyword', {
  getInterestKeywords: () => ({
    queryKey: ['keyword', 'interest'],
    queryFn: async () => await keywordService.requestGetInterestKeywords(),
  }),

  getIsInterestKeywordById: (keywordId: number) => ({
    queryKey: ['keyword', 'IsInterestByKeywordId', keywordId],
    queryFn: async () => await keywordService.requestGetIsInterestKeywordById(keywordId),
  }),
});

export default keywordQueryKeys;
