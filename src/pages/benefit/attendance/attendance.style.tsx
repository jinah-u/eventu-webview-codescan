import { styled } from '@mui/material';
import { ReactComponent as AttendanceIcon } from 'assets/icons/ico_this_week_attendance.svg';
import { ReactComponent as Attendance3 } from 'assets/icons/ico_attendance_3.svg';
import { ReactComponent as Attendance5 } from 'assets/icons/ico_attendance_5.svg';
import { ReactComponent as Attendance7 } from 'assets/icons/ico_attendance_7.svg';
import { ReactComponent as Attendance3Complete } from 'assets/icons/ico_attendance_3_complete.svg';
import { ReactComponent as Attendance5Complete } from 'assets/icons/ico_attendance_5_complete.svg';
import { ReactComponent as Attendance7Complete } from 'assets/icons/ico_attendance_7_complete.svg';

export const HeadTitle = styled('span')(({ theme }) => ({
  ...theme.typography.subHeadingB,
  color: theme.palette.black100.main,
}));
export const HeadDateRange = styled('span')(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.black90.main,
}));
export const ThisWeekAttendanceContainer = styled('div')(({ theme }) => ({
  background: theme.palette.black2.main,
  borderRadius: 20,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 12,
  padding: 20,
  marginBottom: 10,
}));
export const ThisWeekAttendanceText = styled('span')(({ theme }) => ({
  ...theme.typography.body2M,
  color: theme.palette.black90.main,
  '.number': {
    color: theme.palette.brand50.main,
  },
}));
export const Attendance = AttendanceIcon;
export const ContinualAttendaceBox = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'flex',
  gap: 14,
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: 80,
}));
export const IconBtn = styled('button')(() => ({
  border: 'none',
  background: 'none',
  textAlign: 'center',
}));
export const ContinualAttendaceIconBox = styled('div')<{ activate?: boolean }>(
  ({ theme, activate = false }) => ({
    borderRadius: 20,
    ...(activate && { outline: `2px solid ${theme.palette.brand50.main}` }),
    height: 96,
  }),
);
export const ContinualAttendaceIconLabel = styled('span')(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.black100.main,
}));
export const Attendance3Icon = Attendance3;
export const Attendance5Icon = Attendance5;
export const Attendance7Icon = Attendance7;
export const Attendance3CompleteIcon = Attendance3Complete;
export const Attendance5CompleteIcon = Attendance5Complete;
export const Attendance7CompleteIcon = Attendance7Complete;
