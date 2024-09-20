import { styled } from '@mui/material';
import { EventUFieldBox } from 'components/forms/EventUField';
import { eventUColor } from '../../../constants/colors';
export const ImgContainer = styled('div')({
  width: '100%',
  padding: '20px 0',
  display: 'flex',
  justifyContent: 'center',
});
export const MainImg = styled('img')({
  width: '100%',
  height: 'auto',
});
export const FormContainer = styled('div')({
  display: 'flex',
  marginBottom: '70px',
  flexDirection: 'column',
  overflowX: 'hidden',
});
export const InputContainer = styled('div')({
  display: 'grid',
  gridTemplateColumns: 'calc(100% - 96px) 90px',
  alignItems: 'center',
  gap: 6,
});
export const Btn = styled('button')(({ theme }) => ({
  ...theme.typography.body2,
  width: '90px',
  padding: '0 16px',
  height: '56px',
  borderRadius: 12,
  border: 'none',
  backgroundColor: theme.palette.brand5.main,
  color: theme.palette.brand50.main,
  cursor: 'pointer',
  '&:disabled': {
    backgroundColor: theme.palette.black10.main,
    color: theme.palette.black30.main,
  },
}));
export const TitleText = styled('span')(({ theme }) => ({
  ...theme.typography.body1B,
  color: theme.palette.black90.main,
}));
export const DescText = styled('span')(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.black30.main,
}));
export const CustomGap = styled('div')<{ height: number }>(({ height = 20 }) => ({
  width: '100%',
  height,
}));

export const ProgressBarLabelWrapper = styled('div')`
  display: flex;
  width: 100%;
  padding-top: 7px;
  align-items: center;
  flex-wrap: nowrap;
  justify-content: space-between;
`;

export const ProgressBarTitle = styled('div')`
  color: ${eventUColor.black90};
  font-family: 'Noto Sans KR';
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: 24px; /* 150% */
`;

export const ProgressMarkerWrapper = styled('div')<{ progress: number }>(
  props => `
  position: relative;
  bottom: -16px;
  left: -25px;
  z-index: 1;
  width: 100%;
  text-align: left;
  transform: translateX(${props.progress}%);
`,
);

export const ProgressBarLabel = styled('div')<{ isOn?: boolean }>(
  props =>
    `
  color: ${props.isOn ? eventUColor.brand50 : eventUColor.black30};
  text-align: center;
  font-family: "Noto Sans KR";
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 24px;
  `,
);
