import { useMutation, useQuery } from '@tanstack/react-query';
import benefitQueryKeys from './queryKeys/benefitQueryKeys';
import BenefitService, { RecordHistoryRequest } from '../services/benefitService';

const useMissionQuery = () => {
  const service = new BenefitService();
  const useGetInformationOfMission = () => {
    return useQuery({ ...benefitQueryKeys.getInformationOfMission() });
  };
  const useRequestMissionReward = () => {
    return useMutation({
      mutationKey: ['benefit', 'requestMissionReward'],
      mutationFn: async (request: RecordHistoryRequest) =>
        await service.requestMissionReward(request),
    });
  };
  return {
    useGetInformationOfMission,
    useRequestMissionReward,
  };
};
export default useMissionQuery;
