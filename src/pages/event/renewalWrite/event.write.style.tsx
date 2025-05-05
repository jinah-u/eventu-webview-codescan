import { Box, Container, styled } from '@mui/material';
import { FixedBottomContainer } from '../../../components/containers/FixedContainer';
import { ProgressBar } from 'components';

export const PageContainer = styled(Container)`
  max-width: 430px;
  display: flex;
  flex-direction: column;
`;

export const FooterContainer = styled(FixedBottomContainer)`
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 0;
  background-color: ${({ theme }) => theme.palette.white.main};
  border: 0;
  border-top: 1px solid ${({ theme }) => theme.palette.black6.main};
`;

export const ChipTextWrap = styled('div')`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 6px;
`;
export const TitleContainer = styled('div')`
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 100%;
  padding: 20px;
`;

export const StepProgressBar = styled(ProgressBar)`
  max-width: 430px;
  width: 100%;
  height: 6px;
  border-radius: 0;
  position: fixed;
  bottom: 72.5px;

  .MuiLinearProgress-bar {
    border-radius: 0;
  }
`;
export const InputContainer = styled('div')`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 0 20px;
`;

export const LoadingContainer = styled(Box)`
  display: flex;
  justify-content: center;
  padding: 20px;
`;
