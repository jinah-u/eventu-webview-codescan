import { Container as MuiContainer, styled } from '@mui/material';
import { FixedBottomContainer } from 'components/containers/FixedContainer';

export const Container = styled(MuiContainer)``;
export const ContentContainer = styled('div')`
  min-height: 100dvh;
  padding: 20px;
  padding-bottom: 84px;
  display: flex;
  flex-direction: column;
  gap: 22px;
`;
export const FooterContainer = styled(FixedBottomContainer)(({ theme }) => ({
  backgroundColor: theme.palette.black2.main,
}));

export const Lifter = styled('div')<{ extraHeight?: number }>`
  height: ${({ extraHeight }) => extraHeight ?? 0}px;
`;

export const FieldWrapper = styled('div')<{ hasError?: boolean }>`
  margin-bottom: ${({ hasError }) => (hasError ? '12px' : '0')};
`;

export const NoFocusBorderWrapper = styled('div')`
  && select:focus {
    border: 1px solid ${({ theme }) => theme.palette.black20.main}; !important;
  }
  
  && button:focus {
    border: 1px solid ${({ theme }) => theme.palette.black20.main}; !important;
  }
`;
