import { useQuery } from '@tanstack/react-query';
import { pointQueryKeys } from './queryKeys';

const usePointQuery = () => {
  const useGetPointTypes = () => {
    return useQuery({ ...pointQueryKeys.getPointTypes() });
  };
  const useGetInformationOfPoint = () => {
    return useQuery({ ...pointQueryKeys.getInformationOfPoint() });
  };
  const useGetInformationOfMemberClass = () => {
    return useQuery({ ...pointQueryKeys.getInformationOfMemberClass() });
  };
  const useGetCurrentHavePoint = () => {
    return useQuery({ ...pointQueryKeys.getCurrentHavePoint() });
  };
  return {
    useGetPointTypes,
    useGetInformationOfPoint,
    useGetInformationOfMemberClass,
    useGetCurrentHavePoint,
  };
};
export default usePointQuery;
