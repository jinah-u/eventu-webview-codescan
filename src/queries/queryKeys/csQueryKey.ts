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
  getQnaDetail: (qnaId: number) => ({
    queryKey: ['cs', 'getQnaDetail', qnaId],
    queryFn: () => service.getQnaDetail(qnaId),
  }),
});
export default csQueryKeys;
