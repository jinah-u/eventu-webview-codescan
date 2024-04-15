import { createQueryKeys } from '@lukemorales/query-key-factory';
import Api from 'services/api';

const api = new Api('https://api.example.com');
const missionQueryKeys = createQueryKeys('mission', {
  list: { queryKey: ['missions'], queryFn: () => api.get<Mission.MissionList>('/missions') },
  detail: (missionId: number) => ({
    queryKey: ['mission', 'detail', missionId],
    queryFn: api.get<Mission.MissionObject>(`/missions/${missionId}`),
  }),
});
export default missionQueryKeys;
