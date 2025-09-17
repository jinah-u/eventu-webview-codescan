import { styled } from '@mui/material';
import MagazineCard from 'components/cards/MagazineCard';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { ReactComponent as FountainPenIcon } from 'assets/icons/ico_pencil.svg';
import ListTabs from 'components/lists/ListTabs';
import React, { useEffect, useState } from 'react';
import { Search, Magazine } from 'types';
import useMagazineQuery from '../../../queries/useMagazineQuery';
import { HomeList, HomeListHeader } from '../../../components/lists/homeList/HomeList';
import { MagazineListSkeleton } from 'components/skeletons/MagazineSkeleton';
import { HomeListHeaderSkeleton } from 'components/skeletons/HomeListSkeleton';
import { TextSkeleton } from 'components/skeletons/skeletons.style';
import { eventStore } from 'stores';
import AdBanner from 'components/ads/banner';
import { useCheckSessionWithoutIntercept } from 'queries/useMemberQuery';
import { PostMessageService } from '../../../services';
import { usePostMessage } from '../../../hooks';

const S = {
  TabWrapper: styled('div')({
    marginTop: -12,
  }),
  Content: styled('div')({
    display: 'grid',
    gap: 32,
    background: 'none',
  }),
};

const HomeMagazineList = () => {
  const navigate = useCustomNavigate();
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);
  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;

  const [activeTab, setActiveTab] = useState<number>(0);
  const [tabInfo, setTabInfo] = useState<Search.TabInfoItem[]>([{ text: '전체', value: 0 }]);
  const [magazines, setMagazines] = useState<Magazine.Item[]>([]);

  const magazineList = useMagazineQuery.useGetHomeMagazineList(activeTab || 0);
  const magazineCategories = useMagazineQuery.useGetHomeMagazineCategories();
  const { keywordCategories } = eventStore();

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
        setMagazines(magazineList.data.filter(el => !!el));
      }
    }
  }, [magazineList.data, activeTab]);

  const handleClickTab = (clickedTab: number) => {
    setActiveTab(clickedTab);
  };

  const goBrandPrizeDetail = (keywordId: number) => {
    logAnalyticsEvent({ eventName: 'click_reward', params: { reward_id: keywordId } });
    navigate(`/event/brand-prize/${keywordId}`);
  };

  return (
    <>
      {magazineList.isLoading ? (
        <HomeList>
          <HomeListHeaderSkeleton />
          <TextSkeleton
            variant="rounded"
            style={{ width: 242, height: 20, borderRadius: 12, margin: '6px 0px 36px 0px' }}
          />
          <MagazineListSkeleton listSize={1} />
        </HomeList>
      ) : (
        magazines.length > 0 && (
          <HomeList>
            <HomeListHeader
              title="매거진"
              titleIcon={<FountainPenIcon />}
              link="이야기 보러가기"
              onClickLink={() => {
                logAnalyticsEvent({ eventName: 'click_magazine_page' });
                navigate(`/benefit/magazine`);
              }}
            />
            <S.TabWrapper>
              <ListTabs
                activeTab={activeTab}
                onClick={handleClickTab}
                tabInfo={tabInfo}
                tabsWrapperStyle={{ padding: '0px' }}
              />
            </S.TabWrapper>
            <S.Content>
              {magazines.map((magazine, index) => (
                <React.Fragment key={magazine.magazineId}>
                  <MagazineCard
                    id={magazine.magazineId}
                    title={magazine.magazineNm}
                    mainImg={magazine.thumbnailImgUrl}
                    onClick={() => {
                      logAnalyticsEvent({
                        eventName: 'click_magazine',
                        params: { magazine_id: magazine.magazineId },
                      });
                      navigate(`/benefit/magazine/${magazine.magazineId}`);
                    }}
                    prizes={[
                      {
                        id: magazine.keywordId1,
                        title: magazine.keywordNm1,
                        image:
                          magazine.keywordImgUrl1 ||
                          keywordCategories.find(
                            category => category.keywordCategoryId === magazine.keywordCategoryId1,
                          )?.categoryImageUrl ||
                          '',
                        onClick: () => goBrandPrizeDetail(magazine.keywordId1),
                      },
                      {
                        id: magazine.keywordId2,
                        title: magazine.keywordNm2,
                        image:
                          magazine.keywordImgUrl2 ||
                          keywordCategories.find(
                            category => category.keywordCategoryId === magazine.keywordCategoryId2,
                          )?.categoryImageUrl ||
                          '',
                        onClick: () => goBrandPrizeDetail(magazine.keywordId2),
                      },
                      {
                        id: magazine.keywordId3,
                        title: magazine.keywordNm3,
                        image:
                          magazine.keywordImgUrl3 ||
                          keywordCategories.find(
                            category => category.keywordCategoryId === magazine.keywordCategoryId3,
                          )?.categoryImageUrl ||
                          '',
                        onClick: () => goBrandPrizeDetail(magazine.keywordId3),
                      },
                    ]}
                  />
                  {index === 0 && (
                    <AdBanner
                      placementCd={isLogin ? '201017' : '201018'}
                      sspVariant="nameTag"
                      style={{ borderRadius: 20, overflow: 'hidden' }}
                    />
                  )}
                </React.Fragment>
              ))}
            </S.Content>
          </HomeList>
        )
      )}
    </>
  );
};
export default HomeMagazineList;
