import { createQueryKeys } from '@lukemorales/query-key-factory';
import Api from 'services/api';

const api = new Api('https://api.example.com');
const attendanceQueryKeys = createQueryKeys('attendance', {
  list: {
    queryKey: ['attendances'],
    queryFn: () => api.get<Attendance.AttendanceObject[]>('/attendances'),
  },
  detail: (attendanceId: number) => ({
    queryKey: ['attendance', 'detail', attendanceId],
    queryFn: api.get<Attendance.AttendanceObject>(`/attendances/${attendanceId}`),
  }),
});
