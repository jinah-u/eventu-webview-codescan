import { createQueryKeys } from '@lukemorales/query-key-factory';
import PromotionService from 'services/promotionService';

const api = new PromotionService();
const promotionQueryKeys = createQueryKeys('promotion', {
  checkApplied: (promotionId: number) => ({
    queryKey: ['promotion', 'getPromotionByMember', promotionId],
    queryFn: async () => await api.checkApplied(promotionId),
  }),
});

export default promotionQueryKeys;
