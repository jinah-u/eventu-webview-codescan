import { Divider, Stack, styled } from '@mui/material';
import MagazineCard, { MagazineCardProps } from 'components/cards/MagazineCard';
import main1 from 'assets/images/pages/magazine/image_main_1.png';
import main2 from 'assets/images/pages/magazine/image_main_2.png';
import main3 from 'assets/images/pages/magazine/image_main_3.png';
import sub1 from 'assets/images/pages/magazine/image_sub_1.png';
import sub2 from 'assets/images/pages/magazine/image_sub_2.png';
import sub3 from 'assets/images/pages/magazine/image_sub_3.png';
import { Footer } from 'components';
import { CustomGap } from '../friendInvit/friendInvite.style';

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
  return (
    <>
      <CustomGap height={20} />
      <Stack divider={<Divider />}>
        {list.map((item, index) => (
          <CardContainer key={index}>
            <MagazineCard {...item} />
          </CardContainer>
        ))}
      </Stack>
      <Footer />
    </>
  );
};
export default Magazine;
