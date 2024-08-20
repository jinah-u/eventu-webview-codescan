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
    gap: 16,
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
    { text: '겨울', value: 1 },
    { text: '애플', value: 2 },
  ]);
  const magazineList = [
    {
      title: '추운 겨울, 따뜻하게 만들어줄 이벤트',
      prizes: [
        { title: '아이패드', image: mockBrandPrize1 },
        { title: '에어팟', image: mockBrandPrize2 },
        { title: '맥북', image: mockBrandPrize3 },
      ],
      mainImg: mockMagazineMain1,
    },
  ];

  const handleClickTab = (clickedTab: number) => {
    setActiveTab(clickedTab);
    // todo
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
          <MagazineCard key={`magazine-${index}`} {...item} />
        ))}
      </S.Content>
    </ListContainer>
  );
};
export default HomeMagazineList;
