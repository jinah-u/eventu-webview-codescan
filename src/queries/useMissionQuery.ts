import { useQuery } from '@tanstack/react-query';
import { missionQueryKeys } from './queryKeys';

const useMissionListQuery = () => {
  return useQuery({ ...missionQueryKeys.list });
};
const useMissionDetailQuery = (missionId: number) => {
  return useQuery({ ...missionQueryKeys.detail(missionId) });
};

const useMissionQuery = { useMissionListQuery, useMissionDetailQuery };
export default useMissionQuery;
