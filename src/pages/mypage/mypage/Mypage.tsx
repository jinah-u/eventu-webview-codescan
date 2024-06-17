import { styled } from '@mui/material';
import { EventUBtn } from 'components';
import { useRoute } from 'hooks';

const Container = styled('div')`
  padding: 20px;
`;

const Mypage = () => {
  const navigate = useRoute();

  const goInterestBrandPrize = () => navigate({ pathname: 'interestBrandPrize' });

  return (
    <Container>
      <h1>마이페이지</h1>
      <EventUBtn buttontype="primaryFilled" onClick={goInterestBrandPrize}>
        관심 브랜드/경품 목록 바로가기
      </EventUBtn>
    </Container>
  );
};

export default Mypage;
