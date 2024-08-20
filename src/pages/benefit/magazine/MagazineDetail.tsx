import { Divider, Stack, styled } from '@mui/material';
import mainImg from 'assets/images/pages/magazine/image_detail_main.png';
import { BrandPrizeList, EventUBtn } from 'components';
import sub1 from 'assets/images/pages/magazine/image_sub_1.png';
import sub2 from 'assets/images/pages/magazine/image_sub_2.png';
import sub3 from 'assets/images/pages/magazine/image_sub_3.png';
import { CustomGap } from '../friendInvit/friendInvite.style';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { useParams } from 'react-router-dom';
import useMagazineQuery from '../../../queries/useMagazineQuery';

const MagazineMainImg = styled('img')({});
const ListContainer = styled('div')({
  padding: '0 20px',
});
const DividerContainer = styled('div')({
  width: '100%',
  padding: '0 20px',
});
const DivideLine = styled(Divider)({
  borderBottomWidth: 'medium',
});

const MagazineDetail = () => {
  const navigate = useCustomNavigate();

  const params = useParams();
  const magazineId = Number(params.magazineId);

  const magazine = useMagazineQuery.useGetMagazineById(magazineId);

  const goBrandPrizeDetail = (keywordId: number) => {
    navigate(`/event/brand-prize/${keywordId}`);
  };

  if (!magazine.data) return <></>;
  return (
    <Stack
      divider={
        <DividerContainer>
          <DivideLine />
        </DividerContainer>
      }>
      <MagazineMainImg src={magazine.data.imageUrl} />
      <ListContainer>
        <BrandPrizeList
          listType="magazine"
          items={[
            {
              id: magazine.data.keywordId1,
              title: magazine.data.keywordNm1,
              image: magazine.data.keywordImgUrl1,
              onClick: () => goBrandPrizeDetail(magazine.data.keywordId1),
            },
            {
              id: magazine.data.keywordId2,
              title: magazine.data.keywordNm2,
              image: magazine.data.keywordImgUrl2,
              onClick: () => goBrandPrizeDetail(magazine.data.keywordId2),
            },
            {
              id: magazine.data.keywordId3,
              title: magazine.data.keywordNm3,
              image: magazine.data.keywordImgUrl3,
              onClick: () => goBrandPrizeDetail(magazine.data.keywordId3),
            },
          ]}
        />
        <CustomGap height={32} />
        <EventUBtn
          buttontype="primaryFilled"
          // buttontype="primaryFilled2"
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
