import { LinearProgress, LinearProgressProps, styled } from '@mui/material';

const ProgressBarStyle = styled(LinearProgress)(({}) => ({}));
const ProgressBar = (props: LinearProgressProps) => <ProgressBarStyle {...props} />;
export default ProgressBar;
