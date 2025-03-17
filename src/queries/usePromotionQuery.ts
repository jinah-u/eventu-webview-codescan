import { useMutation, useQuery } from '@tanstack/react-query';
import PromotionService from 'services/promotionService';
import promotionQueryKeys from './queryKeys/promotionQueryKeys';
import eventUQueryClient from './eventUQueryClient';

const usePromotionQuery = (promotionId: number) => {
  const api = new PromotionService();

  // queries
  const useGetPromotionInfo = () => {
    return useQuery({
      ...promotionQueryKeys.getPromotionInfo(promotionId),
      refetchOnWindowFocus: true,
    });
  };
  const useGetTicketList = ({ containUsedTicket }: { containUsedTicket: boolean }) => {
    return useQuery({
      ...promotionQueryKeys.getTicketList(promotionId, containUsedTicket),
      refetchOnWindowFocus: true,
    });
  };
  const useGetApplicationList = () => {
    return useQuery({
      ...promotionQueryKeys.getApplicationList(promotionId),
      refetchOnWindowFocus: true,
    });
  };
  const useGetWinningList = () => {
    return useQuery({
      ...promotionQueryKeys.getWinningList(promotionId),
      refetchOnWindowFocus: true,
    });
  };

  // mutations
  const useApplyPromotion = () => {
    return useMutation({
      mutationFn: () => api.applyPromotion(promotionId),
      onSuccess: () => {
        eventUQueryClient.refetchQueries({ queryKey: promotionQueryKeys._def });
      },
    });
  };

  return {
    useGetPromotionInfo,
    useGetTicketList,
    useGetApplicationList,
    useApplyPromotion,
    useGetWinningList,
  };
};

export default usePromotionQuery;
