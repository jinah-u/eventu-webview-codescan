import { styled } from '@mui/material';
import { ReactComponent as TodayOfMissionIcon } from 'assets/icons/ico_today_of_mission_primary.svg';
import { ReactComponent as AttendanceIcon } from 'assets/icons/ico_attendance.svg';
import { ReactComponent as EventApplyIcon } from 'assets/icons/ico_event_apply.svg';
import { ReactComponent as FeedIcon } from 'assets/icons/ico_take_a_look_feed.svg';
import { ReactComponent as Check } from 'assets/icons/ico_btn_check.svg';

export const PrimaryMissionIcon = TodayOfMissionIcon;
export const AttendanceMission = AttendanceIcon;
export const ApplyMission = EventApplyIcon;
export const FeedMission = FeedIcon;
export const CheckIcon = Check;
export const HeadTitle = styled('span')(({ theme }) => ({
  ...theme.typography.heading3B,
  color: theme.palette.black80.main,
  '.brand50': {
    color: theme.palette.brand50.main,
  },
}));
export const MissionBtn = styled('button')(({ theme }) => ({
  width: '100%',
  background: 'none',
  border: 'none',
  display: 'grid',
  gridTemplateColumns: '64px auto 60px',
  gap: 16,
  alignItems: 'center',
  padding: '20px 0',
}));
export const MissionBtnLabelBox = styled('div')(({ theme }) => ({
  width: '100%',
  textAlign: 'left',
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
}));
export const LabelTop = styled('span')(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.black50.main,
}));
export const LabelBottom = styled('span')(({ theme }) => ({
  ...theme.typography.body1,
  color: theme.palette.black80.main,
}));
export const StatusText = styled('span')<{ completed: boolean }>(
  ({ theme, completed = false }) => ({
    ...theme.typography.body2,
    ...(completed ? { color: theme.palette.black90.main } : { color: theme.palette.brand50.main }),
  }),
);
