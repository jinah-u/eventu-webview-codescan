import { Divider, Stack, styled } from '@mui/material';
import mainImg from 'assets/images/pages/magazine/image_detail_main.png';
import { BrandPrizeList, EventUBtn } from 'components';
import sub1 from 'assets/images/pages/magazine/image_sub_1.png';
import sub2 from 'assets/images/pages/magazine/image_sub_2.png';
import sub3 from 'assets/images/pages/magazine/image_sub_3.png';
import { CustomGap } from '../friendInvit/friendInvite.style';
import { useCustomNavigate } from 'hooks/useCustomNavigate';

const MagazineMainImg = styled('img')({});
const ListContainer = styled('div')({
  padding: '0 20px',
});
const MagazineDetail = () => {
  const navigate = useCustomNavigate();
  return (
    <Stack divider={<Divider />}>
      <MagazineMainImg src={mainImg} />
      <ListContainer>
        <BrandPrizeList
          listType="magazine"
          items={[
            { title: '스타벅스', image: sub1 },
            { title: '메가커피', image: sub2 },
            { title: '이디야', image: sub3 },
          ]}
        />
        <CustomGap height={32} />
        <EventUBtn
          buttontype="primaryOutline"
          onClick={() => navigate('/benefit/magazine')}
          fullWidth>
          다른 이야기 보러가기
        </EventUBtn>
        <CustomGap height={32} />
      </ListContainer>
    </Stack>
  );
};
export default MagazineDetail;
