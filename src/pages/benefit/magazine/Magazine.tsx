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
import useMagazineQuery from '../../../queries/useMagazineQuery';
import { useInfiniteQuery } from '@tanstack/react-query';
import benefitService from '../../../services/benefitService';
import BenefitService from '../../../services/benefitService';
import { Page } from '../../../services/api';
import { MagazineItem } from '../../../types/magazine';

const CardContainer = styled('div')({
  padding: '0 20px',
});
const Magazine = () => {
  const list: MagazineCardProps[] = [
    {
      title: '추운 겨울, 따뜻하게 만들어줄 이벤트',
      mainImg: main1,
      prizes: [
        { title: '스타벅스', image: sub1 },
        { title: '메가커피', image: sub2 },
        { title: '이디야', image: sub3 },
      ],
    },
    {
      title: '추운 겨울, 따뜻하게 만들어줄 이벤트',
      mainImg: main2,
      prizes: [
        { title: '스타벅스', image: sub1 },
        { title: '메가커피', image: sub2 },
        { title: '이디야', image: sub3 },
      ],
    },
    {
      title: '추운 겨울, 따뜻하게 만들어줄 이벤트',
      mainImg: main3,
      prizes: [
        { title: '스타벅스', image: sub1 },
        { title: '메가커피', image: sub2 },
        { title: '이디야', image: sub3 },
      ],
    },
  ];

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

  return (
    <>
      <CustomGap height={20} />
      <Stack divider={<Divider />}>
        <InfiniteScroll useInfiniteQueryResult={magazineList}>
          {magazineList.data?.pages.map((group: any, index: number) => (
            <div key={index}>
              {group.list.map((magazine: MagazineItem) => (
                <CardContainer key={magazine.magazineId}>
                  <MagazineCard
                    title={magazine.magazineNm}
                    mainImg={magazine.thumbnailImgUrl}
                    prizes={[
                      { title: magazine.keywordNm1, image: magazine.keywordImgUrl1 },
                      { title: magazine.keywordNm2, image: magazine.keywordImgUrl2 },
                      { title: magazine.keywordNm3, image: magazine.keywordImgUrl3 },
                    ]}
                  />
                </CardContainer>
              ))}
            </div>
          ))}
        </InfiniteScroll>
      </Stack>
      <Footer />
    </>
  );
};
export default Magazine;
