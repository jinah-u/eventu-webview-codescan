import { createQueryKeys } from '@lukemorales/query-key-factory';
import Api from 'services/api';

const api = new Api('https://api.example.com');
const pointQueryKeys = createQueryKeys('point', {
  fetchCurrentAvailabePoint: (userId: string) => ({
    queryKey: [userId],
    queryFn: () => api.get(`/users/${userId}`),
  }),
});
export default pointQueryKeys;
