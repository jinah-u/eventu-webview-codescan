import { styled } from '@mui/material';
import { EventUBtn } from 'components';
import { useRoute } from 'hooks';
import MyEventTabs from './component/myEventTabs/MyEventTabs';

const Container = styled('div')`
  min-height: 100dvh;
`;
const ProfileContainer = styled('div')`
  padding: 20px;
  height: 250px;
`;

const Mypage = () => {
  const navigate = useRoute();
  const goInterestBrandPrize = () => navigate({ pathname: 'interestBrandPrize' });

  return (
    <Container>
      <ProfileContainer>
        <EventUBtn buttontype="primaryFilled" onClick={goInterestBrandPrize} fullWidth>
          관심 브랜드/경품 목록 바로가기
        </EventUBtn>
      </ProfileContainer>
      <MyEventTabs />
    </Container>
  );
};

export default Mypage;
