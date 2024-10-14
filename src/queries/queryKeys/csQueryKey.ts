import { createQueryKeys } from '@lukemorales/query-key-factory';
import { CsService } from 'services/csService';
import { CS } from 'types';

const service = new CsService();

const csQueryKeys = createQueryKeys('cs', {
  getTermsDetail: (termsCd: CS.TermsCd) => ({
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
