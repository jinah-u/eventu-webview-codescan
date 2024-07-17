import { createQueryKeys } from '@lukemorales/query-key-factory';
import { CsService } from 'services/csService';
import { TermsCd } from 'types/cs';

const service = new CsService();

const csQueryKeys = createQueryKeys('cs', {
  getTermsDetail: (termsCd: TermsCd) => ({
    queryKey: ['cs', 'getTermsDetail', termsCd],
    queryFn: () => service.getTermsDetail(termsCd),
  }),
});
export default csQueryKeys;
