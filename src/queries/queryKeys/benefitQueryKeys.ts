import { createQueryKeys } from '@lukemorales/query-key-factory';
import BenefitService from 'services/benefitService';

const service = new BenefitService();

const benefitQueryKeys = createQueryKeys('benefit', {
  getInformationOfAttendance: () => ({
    queryKey: ['benefit', 'getInformationOfAttendance'],
    queryFn: async () => await service.getInformationOfAttendance(),
  }),
  getInformationOfMission: () => ({
    queryKey: ['benefit', 'getInformationOfMission'],
    queryFn: async () => await service.getInformationOfMission(),
  }),
  checkViewFeedToday: () => ({
    queryKey: ['benefit', 'checkViewFeedToday'],
    queryFn: async () => await service.checkViewFeedToday(),
  }),
});
export default benefitQueryKeys;
