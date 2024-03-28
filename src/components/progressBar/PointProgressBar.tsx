import { LinearProgress, LinearProgressProps, styled } from '@mui/material';
import pointIcon from 'assets/icons/point_progress_bar_ico.svg';

const PointProgressBarStyle = styled(LinearProgress)(({ theme }) => ({
  height: '28px',
  barDeterminate: {
    background: `url(${pointIcon}) no-repeat center`,
  },
}));
const PointProgressBar = (props: LinearProgressProps) => (
  <PointProgressBarStyle variant="determinate" {...props} />
);
export default PointProgressBar;
