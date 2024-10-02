import { Box, Container, styled } from '@mui/material';
import { useCustomNavigate } from '../../hooks/useCustomNavigate';
import { EventUBtn } from '../../components';

const NotFoundContainer = styled(Container)({
  height: '100vh',
  display: 'grid',
  justifyContent: 'center',
  alignItems: 'center',
});
const NotFoundContentsBox = styled(Box)({
  display: 'grid',
  justifyContent: 'center',
  gap: 20,
});
const NotFoundTitle = styled('div')(({ theme }) => ({
  ...theme.typography.heading1,
  color: theme.palette.black90.main,
  textAlign: 'center',
}));
const NotFoundDesc = styled('div')(({ theme }) => ({
  ...theme.typography.heading2,
  color: theme.palette.black90.main,
  textAlign: 'center',
}));

const NotFound404 = () => {
  const navigate = useCustomNavigate();
  const handleClick = () => {
    console.log('back');
    navigate('home');
  };
  return (
    <NotFoundContainer>
      <NotFoundContentsBox>
        <NotFoundTitle>404</NotFoundTitle>
        <NotFoundDesc>해당 페이지를 찾을 수 없습니다.</NotFoundDesc>
        <EventUBtn buttontype={'primaryFilled'} onClick={handleClick}>
          홈으로
        </EventUBtn>
      </NotFoundContentsBox>
    </NotFoundContainer>
  );
};
export default NotFound404;
