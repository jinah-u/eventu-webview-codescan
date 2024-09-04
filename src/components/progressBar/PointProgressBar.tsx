import { Box, LinearProgress, LinearProgressProps, styled } from '@mui/material';
import EventUTypography from 'components/typography/EventUTypography';
import { eventUColor } from 'constants/colors';

const PointBottomBox = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'space-between',
}));
const PointProgressBox = styled(Box)(() => ({
  display: 'grid',
  gap: 15,
}));
const PointProgressBarStyle = styled(LinearProgress)(({ theme }) => ({
  height: 10,
  '& .MuiLinearProgress-bar': {
    background: theme.palette.brand50.main,
  },
}));
interface PointProgressBarProps extends Omit<LinearProgressProps, 'value'> {
  currentPoint: number;
  prevLvPoint: number;
  nextLvPoint: number;
}
/* 백분율로 전환해주는 함수 */
const normalize = (value: number, min: number, max: number) => ((value - min) * 100) / (max - min);
/* 최소값을 12로 만들어주는 함수 */
const minimum = (value: number) => (value < 12 ? 12 : value);
/* 포인트 프로그래스 바, 현재 포인트, 현재 레벨의 요구 포인트, 다음 레벨의 요구포인트를 받아 진행율로 가시화 */
const PointProgressBar = ({
  currentPoint = 0,
  prevLvPoint = 0,
  nextLvPoint = 1000,
  ...props
}: PointProgressBarProps) => (
  <PointProgressBox>
    <PointProgressBarStyle
      variant="determinate"
      value={minimum(normalize(currentPoint, prevLvPoint, nextLvPoint))}
      {...props}
    />
    <PointBottomBox>
      <EventUTypography typographyKey="body3">다음 등급까지</EventUTypography>
      <EventUTypography typographyKey="body2M">
        {`${currentPoint.toLocaleString()}/${nextLvPoint.toLocaleString()}`}p
      </EventUTypography>
    </PointBottomBox>
  </PointProgressBox>
);
export default PointProgressBar;
