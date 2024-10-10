import { useMutation, useQuery } from '@tanstack/react-query';
import benefitQueryKeys from './queryKeys/benefitQueryKeys';
import BenefitService, { RecordHistoryRequest } from '../services/benefitService';

const useAttendanceQuery = () => {
  const service = new BenefitService();
  const useGetInformationOfAttendance = (date: number) => {
    return useQuery({ ...benefitQueryKeys.getInformationOfAttendance(date) });
  };

  const useRequestTodayOfAttendance = () => {
    return useMutation({
      mutationKey: ['benefit', 'requestTodayOfAttendance'],
      mutationFn: async () => await service.requestTodayOfAttendance(),
    });
  };

  const useRequestConsecutiveReward = () => {
    return useMutation({
      mutationKey: ['benefit', 'requestConsecutiveReward'],
      mutationFn: async (request: RecordHistoryRequest) =>
        service.requestConsecutiveReward(request),
    });
  };

  return {
    useGetInformationOfAttendance,
    useRequestTodayOfAttendance,
    useRequestConsecutiveReward,
  };
};
export default useAttendanceQuery;
