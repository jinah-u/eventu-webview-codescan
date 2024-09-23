import { FallbackProps } from 'react-error-boundary';
import { styled } from '@mui/material';

const ErrorContainer = styled('div')(() => ({
  width: '100%',
  height: '100vh',
  display: 'grid',
  alignContent: 'center',
  justifyContent: 'center',
}));

const FallbackError = ({ error, resetErrorBoundary }: FallbackProps) => {
  return (
    <ErrorContainer>
      {error}
      <button onClick={resetErrorBoundary}>reset</button>
    </ErrorContainer>
  );
};
export default FallbackError;
