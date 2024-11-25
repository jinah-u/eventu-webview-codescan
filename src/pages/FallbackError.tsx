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

const ErrHeaderTxt = styled('div')(({ theme }) => ({
  ...theme.typography.body1B,
  textAlign: 'center',
}));
const ErrTxt = styled('div')(({ theme }) => ({
  ...theme.typography.body2,
  textAlign: 'center',
}));

const FallbackError = ({ error, resetErrorBoundary }: FallbackProps) => {
  return (
    <ErrorContainer>
      <ErrHeaderTxt>네트워크 연결상태를 확인해주세요</ErrHeaderTxt>
      <ErrTxt>
        연결 상태를 확인하거나 아래 버튼을 <br />
        클릭하여 새로고침 해주세요
      </ErrTxt>
      <EventUBtn buttontype={'primaryFilled'} onClick={resetErrorBoundary}>
        다시 시도하기
      </EventUBtn>
    </ErrorContainer>
  );
};
export default FallbackError;
