import { createQueryKeys } from '@lukemorales/query-key-factory';
import { CsService } from 'services/csService';
import { TermsCd } from 'types/cs';

const service = new CsService();

const csQueryKeys = createQueryKeys('cs', {
  getTermsDetail: (termsCd: TermsCd) => ({
    queryKey: ['cs', 'getTermsDetail', termsCd],
    queryFn: () => service.getTermsDetail(termsCd),
  }),
  getQnaCategories: () => ({
    queryKey: ['cs', 'getQnaCategories'],
    queryFn: service.getQnaCategories,
  }),
});
export default csQueryKeys;
