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
import { useEffect, useState } from 'react';
import { TabInfoItem } from 'Search';
import useSearchQuery from '../../../queries/useSearchQuery';
import useMagazineQuery from '../../../queries/useMagazineQuery';
import { MagazineItem } from '../../../types/magazine';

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

  const magazineList = useMagazineQuery.useGetHomeMagazineList();
  const magazineCategories = useMagazineQuery.useGetHomeMagazineCategories();

  // todo
  const [activeTab, setActiveTab] = useState<number>(0);
  const [tabInfo, setTabInfo] = useState<TabInfoItem[]>([{ text: '전체', value: 0 }]);
  const [magazines, setMagazines] = useState<MagazineItem[]>([]);

  useEffect(() => {
    const newTabInfoData = magazineCategories.data?.map(el => {
      return { text: el.categoryNm, value: el.magazineCategoryId };
    });
    !!newTabInfoData && setTabInfo([{ text: '전체', value: 0 }, ...newTabInfoData]);
  }, [magazineCategories.data]);

  useEffect(() => {
    if (!!magazineList.data) {
      if (activeTab > 0) {
        const sortedMagazineList = magazineList.data.filter(
          el => el.magazineCategoryId === activeTab,
        );
        setMagazines(sortedMagazineList);
      } else {
        setMagazines(magazineList.data);
      }
    }
  }, [magazineList.data, activeTab]);

  const handleClickTab = (clickedTab: number) => {
    setActiveTab(clickedTab);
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
        {magazines.map((magazine, index) => (
          <MagazineCard
            key={magazine.magazineId}
            id={magazine.magazineId}
            title={magazine.magazineNm}
            mainImg={magazine.thumbnailImgUrl}
            prizes={[
              {
                id: magazine.keywordId1,
                title: magazine.keywordNm1,
                image: magazine.keywordImgUrl1,
                onClick: () => goBrandPrizeDetail(magazine.keywordId1),
              },
              {
                id: magazine.keywordId2,
                title: magazine.keywordNm2,
                image: magazine.keywordImgUrl2,
                onClick: () => goBrandPrizeDetail(magazine.keywordId2),
              },
              {
                id: magazine.keywordId3,
                title: magazine.keywordNm3,
                image: magazine.keywordImgUrl3,
                onClick: () => goBrandPrizeDetail(magazine.keywordId3),
              },
            ]}
          />
        ))}
      </S.Content>
    </ListContainer>
  );
};
export default HomeMagazineList;
