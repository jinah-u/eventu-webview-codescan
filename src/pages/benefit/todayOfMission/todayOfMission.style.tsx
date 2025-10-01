import { styled } from '@mui/material';
import { ReactComponent as Check } from 'assets/icons/ico_btn_check.svg';
import { eventUColor } from '../../../constants/colors';

export const ItemImg = styled('img')({
  width: '64px',
  height: '64px',
  borderRadius: '12px',
  padding: '14px',
  background: eventUColor.black2,
});
export const CheckIcon = Check;
export const HeadTitle = styled('span')(({ theme }) => ({
  ...theme.typography.heading3B,
  color: theme.palette.black80.main,
}));
export const HeadTitleHighlight = styled('span')(({ theme }) => ({
  ...theme.typography.heading3B,
  color: theme.palette.brand50.main,
}));
export const MissionBtn = styled('button')(() => ({
  width: '100%',
  background: 'none',
  border: 'none',
  display: 'grid',
  gridTemplateColumns: '64px auto 60px',
  gap: 16,
  alignItems: 'center',
  padding: '16px 0',
}));
export const MissionBtnLabelBox = styled('div')(() => ({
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
  fontFamily: 'Noto Sans KR',
  fontSize: '16px',
  fontStyle: 'normal',
  fontWeight: '500',
  lineHeight: '24px',
}));
export const StatusText = styled('span')<{ completed: boolean }>(
  ({ theme, completed = false }) => ({
    ...theme.typography.body2,
    ...(completed ? { color: theme.palette.black40.main } : { color: theme.palette.brand50.main }),
  }),
);
export const BtnInnerTxt = styled('span')<{ disabled?: boolean }>(({ theme, disabled }) => ({
  ...theme.typography.body3B,
  borderRadius: 100,
  padding: '1px 6px',
  lineHeight: '18px',
  color: theme.palette.brand50.main,
  backgroundColor: theme.palette.brand20.main,
  ...(disabled && {
    color: theme.palette.white.main,
    backgroundColor: theme.palette.black20.main,
  }),
}));
