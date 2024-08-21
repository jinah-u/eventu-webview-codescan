import { styled } from '@mui/material';
import ListContainer from '../../../components/lists/ListContainer';
import MagazineCard from 'components/cards/MagazineCard';
import mockBrandPrize1 from 'assets/images/brandPrizes/mock_brand_prize_1.png';
import mockBrandPrize2 from 'assets/images/brandPrizes/mock_brand_prize_2.png';
import mockBrandPrize3 from 'assets/images/brandPrizes/mock_brand_prize_3.png';
import mockMagazineMain1 from 'assets/images/pages/magazine/image_main_1.png';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { ReactComponent as FountainPenIcon } from 'assets/icons/ico_fountain_pen.svg';
import ListTabs from 'components/lists/ListTabs';
import { useState } from 'react';
import { TabInfoItem } from 'Search';

const S = {
  TabWrapper: styled('div')({
    marginTop: -12,
  }),
  Content: styled('div')({
    display: 'grid',
    gap: 40,
    margin: '20px 0',
    padding: '0 20px',
    background: 'none',
  }),
};

const HomeMagazineList = () => {
  const navigate = useCustomNavigate();

  // todo
  const [activeTab, setActiveTab] = useState<number>(0);
  const [tabInfo, setTabInfo] = useState<TabInfoItem[]>([
    { text: '전체', value: 0 },
    { text: '여름', value: 1 },
    { text: '휴가', value: 2 },
    { text: '추석', value: 3 },
  ]);
  const magazineList = [
    {
      title: '한여름의 시원한 선물!',
      prizes: [
        {
          id: 1,
          title: '스타벅스',
          image: 'https://dev-bimg.eventu.co.kr/images/brand_prize/스타벅스.png',
          onClick: () => goBrandPrizeDetail(1),
        },
        {
          id: 5,
          title: '공차',
          image: 'https://dev-bimg.eventu.co.kr/images/brand_prize/공차.jpg',
          onClick: () => goBrandPrizeDetail(5),
        },
        {
          id: 16,
          title: '더벤티',
          image: 'https://dev-bimg.eventu.co.kr/images/brand_prize/더벤티.png',
          onClick: () => goBrandPrizeDetail(16),
        },
      ],
      mainImg: 'https://dev-bimg.eventu.co.kr/images/magazine/thumbnail/매거진_img1.png',
    },
    {
      title: '휴가의 시작은 저렴한 항공권부터!',
      prizes: [
        {
          id: 118,
          title: '아이패드',
          image: 'https://dev-bimg.eventu.co.kr/images/brand_prize/아이패드.png',
          onClick: () => goBrandPrizeDetail(118),
        },
        {
          id: 119,
          title: '에어팟',
          image: 'https://dev-bimg.eventu.co.kr/images/brand_prize/에어팟.png',
          onClick: () => goBrandPrizeDetail(119),
        },
        {
          id: 124,
          title: '맥북',
          image: 'https://dev-bimg.eventu.co.kr/images/brand_prize/맥북.png',
          onClick: () => goBrandPrizeDetail(124),
        },
      ],
      mainImg: 'https://dev-bimg.eventu.co.kr/images/magazine/thumbnail/매거진_img2.png',
    },
    {
      title: '추석엔 특별한 선물로 사랑을 전하세요!',
      prizes: [
        {
          id: 123,
          title: '롯데리조트',
          image: 'https://dev-bimg.eventu.co.kr/images/brand_prize/롯데호텔리조트.png',
          onClick: () => goBrandPrizeDetail(123),
        },
        {
          id: 122,
          title: '아웃백',
          image: 'https://dev-bimg.eventu.co.kr/images/brand_prize/아웃백.png',
          onClick: () => goBrandPrizeDetail(122),
        },
        {
          id: 34,
          title: '정관장',
          image: 'https://dev-bimg.eventu.co.kr/images/brand_prize/정관장.png',
          onClick: () => goBrandPrizeDetail(34),
        },
      ],
      mainImg: 'https://dev-bimg.eventu.co.kr/images/magazine/thumbnail/매거진_img3.png',
    },
  ];

  const handleClickTab = (clickedTab: number) => {
    setActiveTab(clickedTab);
    // todo
  };

  const goBrandPrizeDetail = (keywordId: number) => {
    navigate(`/event/brand-prize/${keywordId}`);
  };

  return (
    <ListContainer
      title="매거진"
      titleIcon={<FountainPenIcon />}
      link="이야기 보러가기"
      onClickLink={() => navigate(`/benefit/magazine`)}>
      <S.TabWrapper>
        <ListTabs activeTab={activeTab} onClick={handleClickTab} tabInfo={tabInfo} />
      </S.TabWrapper>

      <S.Content>
        {magazineList.map((item, index) => (
          <MagazineCard key={`magazine-${index}`} id={1} {...item} />
        ))}
      </S.Content>
    </ListContainer>
  );
};
export default HomeMagazineList;
