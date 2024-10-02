import { FallbackProps } from 'react-error-boundary';
import { styled } from '@mui/material';
import { EventUBtn } from '../components';

const ErrorContainer = styled('div')(() => ({
  width: '100%',
  height: '100vh',
  display: 'grid',
  alignContent: 'center',
  justifyContent: 'center',
  gap: 20,
}));

const FallbackError = ({ error, resetErrorBoundary }: FallbackProps) => {
  return (
    <ErrorContainer>
      <EventUBtn buttontype={'primaryFilled'} onClick={resetErrorBoundary}>
        새로고침
      </EventUBtn>
    </ErrorContainer>
  );
};
export default FallbackError;
