import BenefitService from '../services/benefitService';
import { useMutation } from '@tanstack/react-query';
import dayjs from 'dayjs';

const service = new BenefitService();

export const useViewFeedQuery = () => {
  return useMutation({
    mutationKey: ['feed', 'viewFeedTab', dayjs().unix()],
    mutationFn: async () => await service.viewFeedTab(),
  });
};

export const useRewardHiddenCard = () => {
  return useMutation({
    mutationFn: service.rewardFeedHiddenCard,
  });
};
