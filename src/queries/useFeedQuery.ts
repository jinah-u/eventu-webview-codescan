import BenefitService from '../services/benefitService';
import { useMutation } from '@tanstack/react-query';
import dayjs from 'dayjs';

const useFeedQuery = () => {
  const service = new BenefitService();
  return useMutation({
    mutationKey: ['feed', 'viewFeedTap', dayjs().unix()],
    mutationFn: async () => await service.viewFeedTab(),
  });
};
export default useFeedQuery;
