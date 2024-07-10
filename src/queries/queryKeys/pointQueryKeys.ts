import { createQueryKeys } from '@lukemorales/query-key-factory';
import PointService from '../../services/pointService';

const api = new PointService();
const pointQueryKeys = createQueryKeys('point', {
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
  getCurrentHavePoint: () => ({
    queryKey: ['point', 'getCurrentHavePoint'],
    queryFn: async () => await api.getCurrentHavePoint(),
  }),
});
export default pointQueryKeys;
