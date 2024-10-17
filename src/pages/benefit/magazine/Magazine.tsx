import { Divider, Stack, styled } from '@mui/material';
import MagazineCard from 'components/cards/MagazineCard';
import { Footer, InfiniteScroll } from 'components';
import { CustomGap } from '../friendInvit/friendInvite.style';
import { useInfiniteQuery } from '@tanstack/react-query';
import BenefitService from '../../../services/benefitService';
import { MagazineItem } from '../../../types/magazine';
import { useCustomNavigate } from '../../../hooks/useCustomNavigate';
import MagazineEmptyState from './MagazineEmptyState';
import { MagazineListSkeleton } from '../../../components/skeletons/MagazineSkeleton';

const MagazineScroll = styled(InfiniteScroll)({
  marginBottom: '32px',
});
const CardContainer = styled('div')({
  padding: '0 20px',
  marginBottom: '32px',
});
const DivideLine = styled(Divider)({
  borderBottomWidth: 'medium',
});

const Magazine = () => {
  const navigate = useCustomNavigate();

  const benefitService = new BenefitService();

  const magazineList = useInfiniteQuery({
    queryKey: ['magazineList'],
    queryFn: ({ pageParam }) => {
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

  const goBrandPrizeDetail = (keywordId: number) => {
    navigate(`/event/brand-prize/${keywordId}`);
  };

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
              {group.list.map((magazine: MagazineItem, index: number) => {
                const totalCnt = group.pagination.total;
                const isLast =
                  pageIdx === Math.floor(totalCnt / 10) && index === (totalCnt % 10) - 1;
                return (
                  <div key={magazine.magazineId}>
                    <CardContainer>
                      <MagazineCard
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
