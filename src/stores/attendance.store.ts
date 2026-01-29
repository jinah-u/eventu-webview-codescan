import { create } from 'zustand';
import { InformationOfAttendance } from '../services/benefitService';

interface AttendanceState {
  informationOfAttendance: InformationOfAttendance;
}
interface AttendanceAction {
  setAttendance: (attendance: InformationOfAttendance) => void;
}
const attendanceStore = create<AttendanceState & AttendanceAction>(set => ({
  informationOfAttendance: {
    attendanceCount: 0,
    attendanceToday: false,
    attendance3Days: false,
    attendance5Days: false,
    attendance7Days: false,
  },
  setAttendance: attendance => set(() => ({ informationOfAttendance: attendance })),
}));
export default attendanceStore;
