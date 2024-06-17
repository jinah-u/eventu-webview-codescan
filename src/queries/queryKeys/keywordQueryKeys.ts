import { createQueryKeys } from '@lukemorales/query-key-factory';
import { KeywordService } from 'services/keywordService';

const keywordService = new KeywordService();

const keywordQueryKeys = createQueryKeys('keyword', {
  getInterestKeywords: () => ({
    queryKey: ['keyword', 'interest'],
    queryFn: async () => await keywordService.requestGetInterestKeywords(),
  }),
});

export default keywordQueryKeys;
