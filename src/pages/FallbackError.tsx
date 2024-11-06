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

const ErrText = styled('div')({});

const FallbackError = ({ error, resetErrorBoundary }: FallbackProps) => {
  return (
    <ErrorContainer>
      {error.code && <ErrText>{error.code}</ErrText>}
      {error.messages && error.messages.map((msg: string) => <ErrText>{msg}</ErrText>)}
      <EventUBtn buttontype={'primaryFilled'} onClick={resetErrorBoundary}>
        새로고침
      </EventUBtn>
    </ErrorContainer>
  );
};
export default FallbackError;
