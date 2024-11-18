import { createQueryKeys } from '@lukemorales/query-key-factory';
import BenefitService from 'services/benefitService';
import { Magazine } from 'types';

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
  getMagazineList: (params: Magazine.ListRequest) => ({
    queryKey: ['benefit', 'getMagazineList', params],
    queryFn: async () => await service.getMagazineList(params),
  }),
  getMagazineById: (magazineId: number) => ({
    queryKey: ['benefit', 'getMagazineById', magazineId],
    queryFn: async () => await service.getMagazineById(magazineId),
  }),
  getHomeMagazineList: (magazineCategoryId: number) => ({
    queryKey: ['benefit', 'getHomeMagazineList', magazineCategoryId],
    queryFn: async () => await service.getHomeMagazineList(magazineCategoryId),
  }),
  getHomeMagazineCategories: () => ({
    queryKey: ['benefit', 'getHomeMagazineCategories'],
    queryFn: async () => await service.getHomeMagazineCategories(),
  }),
});
export default benefitQueryKeys;
