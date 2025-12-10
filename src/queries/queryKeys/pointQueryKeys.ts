import { createQueryKeys } from '@lukemorales/query-key-factory';
import PointService from '../../services/pointService';

const api = new PointService();
const pointQueryKeys = createQueryKeys('points', {
  getPointTypes: () => ({
    queryKey: ['point', 'getPointTypes'],
    queryFn: async () => await api.getPointTypes(),
  }),
  getInformationOfPoint: () => ({
    queryKey: ['point', 'getInformationOfPoint'],
    queryFn: async () => await api.getInformationOfPoint(),
  }),
  getInformationOfMemberClass: () => ({
    queryKey: ['point', 'getInformationOfMemberClass'],
    queryFn: async () => await api.getInformationOfMemberClass(),
  }),
  getInformationOfOtherMemberClass: (memberId: number) => ({
    queryKey: ['point', 'getInformationOfOtherMemberClass'],
    queryFn: async () => await api.getInformationOfOtherMemberClass(memberId),
  }),
  getCurrentHavePoint: () => ({
    queryKey: ['point', 'getCurrentHavePoint'],
    queryFn: async () => await api.getCurrentHavePoint(),
  }),
  checkExpirePoints: () => ({
    queryKey: ['point', 'checkExpirePoints'],
    queryFn: async () => await api.checkExpirePoints(),
  }),
  maxRewardPoints: () => ({
    queryKey: ['point', 'maxRewardPoints'],
    queryFn: async () => await api.getMaxRewardPoints(),
  }),
});
export default pointQueryKeys;
