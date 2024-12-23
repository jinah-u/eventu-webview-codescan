import { createQueryKeys } from '@lukemorales/query-key-factory';
import PromotionService from 'services/promotionService';

const api = new PromotionService();
const promotionQueryKeys = createQueryKeys('promotion', {
  checkApplied: (code: string) => ({
    queryKey: ['promotion', 'getPromotionByMember', code],
    queryFn: async () => await api.checkApplied(code),
  }),
});

export default promotionQueryKeys;
