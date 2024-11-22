import { Divider, Stack, styled } from '@mui/material';
import MagazineCard from 'components/cards/MagazineCard';
import { Footer, InfiniteScroll } from 'components';
import { CustomGap } from '../friendInvit/friendInvite.style';
import { useInfiniteQuery } from '@tanstack/react-query';
import MagazineEmptyState from './MagazineEmptyState';
import { MagazineListSkeleton } from 'components/skeletons/MagazineSkeleton';
import BenefitService from 'services/benefitService';
import { Magazine as MagazineType } from 'types';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { eventStore } from 'stores';
import React from 'react';
import { PostMessageService } from 'services';
import { usePostMessage } from 'hooks';

const MagazineScroll = styled(InfiniteScroll)({
  marginBottom: '32px',
});
const CardContainer = styled('div')({
  padding: '0 20px',
  marginBottom: '32px',
});
const Magazine = () => {
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  const navigate = useCustomNavigate();
  const { keywordCategories } = eventStore();

  const benefitService = new BenefitService();

  const magazineList = useInfiniteQuery({
    queryKey: ['magazineList'],
    queryFn: async ({ pageParam }) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return benefitService.getMagazineList({ page: pageParam, perPage: 10 });
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) => {
      const totalPageLength = lastPage.pagination.totalPage;
      if (totalPageLength > pages.length) {
        return pages.length + 1;
      } else {
        return undefined;
      }
    },
    staleTime: 1000 * 60 * 10,
  });

  const goBrandPrizeDetail = (keywordId: number, keywordCategoryId: number, keywordNm: string) => {
    //firebase analytics 메거진 콘텐츠 하단 경품 클릭 시
    logAnalyticsEvent({
      eventName: 'magazine_click_gift',
      params: keywordCategoryId === 2 ? { brand: keywordNm } : { gift: keywordNm },
    });
    console.log('2');
    navigate(`/event/brand-prize/${keywordId}`);
  };

  //firebase analytics 매거진 영역 페이지 도달 시
  React.useEffect(() => {
    logAnalyticsEvent({ eventName: 'magazine_view_list' });
  }, []);

  if (magazineList.isLoading) {
    return (
      <Stack divider={<Divider />} style={{ padding: '20px' }}>
        <MagazineListSkeleton />
      </Stack>
    );
  }

  if (
    !magazineList.data ||
    magazineList.data.pages.length === 0 ||
    magazineList.data.pages[0].list.length === 0
  ) {
    return (
      <>
        <MagazineEmptyState />
        <Footer />
      </>
    );
  }
  return (
    <>
      <CustomGap height={20} />
      <Stack divider={<Divider />}>
        <MagazineScroll useInfiniteQueryResult={magazineList}>
          {magazineList.data?.pages.map((group: any, pageIdx: number) => (
            <div key={pageIdx}>
              {group.list.map((magazine: MagazineType.Item) => {
                return (
                  <div key={magazine.magazineId}>
                    <CardContainer>
                      <MagazineCard
                        id={magazine.magazineId}
                        title={magazine.magazineNm}
                        mainImg={magazine.thumbnailImgUrl}
                        onClick={() =>
                          navigate(`/benefit/magazine/${magazine.magazineId}?isStack=1`)
                        }
                        prizes={[
                          {
                            id: magazine.keywordId1,
                            title: magazine.keywordNm1,
                            image:
                              magazine.keywordImgUrl1 ||
                              keywordCategories.find(
                                category =>
                                  category.keywordCategoryId === magazine.keywordCategoryId1,
                              )?.categoryImageUrl ||
                              '',
                            onClick: () =>
                              goBrandPrizeDetail(
                                magazine.keywordId1,
                                magazine.keywordCategoryId1,
                                magazine.keywordNm1,
                              ),
                          },
                          {
                            id: magazine.keywordId2,
                            title: magazine.keywordNm2,
                            image:
                              magazine.keywordImgUrl2 ||
                              keywordCategories.find(
                                category =>
                                  category.keywordCategoryId === magazine.keywordCategoryId2,
                              )?.categoryImageUrl ||
                              '',
                            onClick: () =>
                              goBrandPrizeDetail(
                                magazine.keywordId2,
                                magazine.keywordCategoryId2,
                                magazine.keywordNm2,
                              ),
                          },
                          {
                            id: magazine.keywordId3,
                            title: magazine.keywordNm3,
                            image:
                              magazine.keywordImgUrl3 ||
                              keywordCategories.find(
                                category =>
                                  category.keywordCategoryId === magazine.keywordCategoryId3,
                              )?.categoryImageUrl ||
                              '',
                            onClick: () =>
                              goBrandPrizeDetail(
                                magazine.keywordId3,
                                magazine.keywordCategoryId3,
                                magazine.keywordNm3,
                              ),
                          },
                        ]}
                      />
                    </CardContainer>
                  </div>
                );
              })}
            </div>
          ))}
        </MagazineScroll>
      </Stack>
      <Footer />
    </>
  );
};
export default Magazine;
