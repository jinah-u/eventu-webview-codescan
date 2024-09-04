import { createQueryKeys } from '@lukemorales/query-key-factory';
import BenefitService from 'services/benefitService';
import { MagazineListRequest } from '../../types/magazine';
import dayjs from 'dayjs';

const service = new BenefitService();

const benefitQueryKeys = createQueryKeys('benefit', {
  getInformationOfAttendance: date => ({
    queryKey: ['benefit', 'getInformationOfAttendance', date],
    queryFn: async () => await service.getInformationOfAttendance(),
  }),
  getInformationOfMission: date => ({
    queryKey: ['benefit', 'getInformationOfMission', date],
    queryFn: async () => await service.getInformationOfMission(),
  }),
  checkViewFeedToday: () => ({
    queryKey: ['benefit', 'checkViewFeedToday'],
    queryFn: async () => await service.checkViewFeedToday(),
  }),
  getMagazineList: (params: MagazineListRequest) => ({
    queryKey: ['benefit', 'getMagazineList', params],
    queryFn: async () => await service.getMagazineList(params),
  }),
  getMagazineById: (magazineId: number) => ({
    queryKey: ['benefit', 'getMagazineById', magazineId],
    queryFn: async () => await service.getMagazineById(magazineId),
  }),
  getHomeMagazineList: () => ({
    queryKey: ['benefit', 'getHomeMagazineList'],
    queryFn: async () => await service.getHomeMagazineList(),
  }),
  getHomeMagazineCategories: () => ({
    queryKey: ['benefit', 'getHomeMagazineCategories'],
    queryFn: async () => await service.getHomeMagazineCategories(),
  }),
});
export default benefitQueryKeys;
