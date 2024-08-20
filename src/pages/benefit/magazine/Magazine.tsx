import { Divider, Stack, styled } from '@mui/material';
import MagazineCard, { MagazineCardProps } from 'components/cards/MagazineCard';
import main1 from 'assets/images/pages/magazine/image_main_1.png';
import main2 from 'assets/images/pages/magazine/image_main_2.png';
import main3 from 'assets/images/pages/magazine/image_main_3.png';
import sub1 from 'assets/images/pages/magazine/image_sub_1.png';
import sub2 from 'assets/images/pages/magazine/image_sub_2.png';
import sub3 from 'assets/images/pages/magazine/image_sub_3.png';
import { Footer, InfiniteScroll } from 'components';
import { CustomGap } from '../friendInvit/friendInvite.style';
import { useInfiniteQuery } from '@tanstack/react-query';
import BenefitService from '../../../services/benefitService';
import { MagazineItem } from '../../../types/magazine';
import { useCustomNavigate } from '../../../hooks/useCustomNavigate';

const MagazineScroll = styled(InfiniteScroll)({
  marginBottom: '32px',
});
const CardContainer = styled('div')({
  padding: '0 20px',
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
                    {!isLast && <DivideLine />}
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
