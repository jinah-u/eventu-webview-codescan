import { Box, LinearProgress, LinearProgressProps, styled } from '@mui/material';
import pointIcon from 'assets/icons/point_progress_bar_ico.svg';
import EventUTypography from 'components/typography/BasicTypograpy';
import { eventUColor } from 'constants/colors';
import { ReactComponent as PointIcon } from 'assets/icons/linear_progress_point_icon.svg';

const PointIndicator = styled('span')({
  position: 'relative',
  borderRadius: '20px',
  background: `url(${pointIcon}) no-repeat 6px center`,
  bottom: '30.5px',
  color: eventUColor.white,
  textIndent: '25px',
  display: 'flex',
  alignItems: 'center',
});
const PointBottomBox = styled(Box)(({}) => ({
  display: 'flex',
  justifyContent: 'space-between',
}));
const PointBottomTextBox = styled(Box)(({}) => ({
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
}));
const PointProgressBox = styled(Box)(({}) => ({
  display: 'grid',
  gap: '6px',
}));
const PointProgressBarStyle = styled(LinearProgress)(({}) => ({
  height: '28px',
  '& .MuiLinearProgress-bar': {
    background: eventUColor.progressBar,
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
      <PointIndicator>
        <EventUTypography typographyKey="number3B" colorKey="white">
          {currentPoint.toLocaleString()}
        </EventUTypography>
      </PointIndicator>
      <PointBottomTextBox>
        <EventUTypography typographyKey="body3">다음 등급까지</EventUTypography>
        <PointIcon />
        <EventUTypography typographyKey="number4B">
          {(nextLvPoint - currentPoint).toLocaleString()}
        </EventUTypography>
      </PointBottomTextBox>
    </PointBottomBox>
  </PointProgressBox>
);
export default PointProgressBar;
