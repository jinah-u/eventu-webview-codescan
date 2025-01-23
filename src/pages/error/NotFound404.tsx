import { Container, styled } from '@mui/material';
import { useEffect } from 'react';
import { PostMessageService } from 'services';

const NotFoundContainer = styled(Container)({
  height: '100vh',
  display: 'grid',
  justifyContent: 'center',
  alignItems: 'center',
});

const NotFound404 = () => {
  useEffect(() => {
    new PostMessageService().postMessage({
      type: 'error',
      payload: new Error('페이지를 찾을 수 없습니다.'),
    });
  }, []);

  return <NotFoundContainer />;
};
export default NotFound404;
