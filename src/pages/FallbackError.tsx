import { FallbackProps } from 'react-error-boundary';

const FallbackError = ({ error, resetErrorBoundary }: FallbackProps) => {
  return (
    <div>
      {error}
      <button onClick={resetErrorBoundary}>reset</button>
    </div>
  );
};
export default FallbackError;
