import { styled } from '@mui/material';
import step1src from 'assets/images/pages/promotion/memberInvite/desc_step_1.png';
import step2src from 'assets/images/pages/promotion/memberInvite/desc_step_2.png';
import step3src from 'assets/images/pages/promotion/memberInvite/desc_step_3.png';
import { EventUTypography } from 'components';
import NumberIcon from 'pages/promotion/component/Icons/NumberIcon';

const Container = styled('div')(({ theme }) => ({
  backgroundColor: 'rgba(217, 229, 255, 1)',
  [theme.breakpoints.down(320 + 1)]: {
    padding: '10px 0 20px 0',
  },
  [theme.breakpoints.up(320 + 1)]: {
    padding: '10px 20px 20px 20px',
  },
}));

const TitleTop = styled('span')(({ theme }) => ({
  ...theme.typography.heading3B,
  fontFamily: 'Gmarket Sans TTF',
}));

const Card = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.white.main,
  borderRadius: 20,
  padding: '0 20px',
  display: 'flex',
  justifyContent: 'space-between',
}));

const CardImage = styled('img')(({ theme }) => ({
  width: 98,
  height: 114,
}));

const DescTitle = styled('span')(({ theme }) => ({
  ...theme.typography.body1B,
  fontFamily: 'Gmarket Sans TTF',
  color: theme.palette.black90.main,
}));

const Underline = styled('span')(() => ({
  textDecoration: 'underline',
  fontWeight: 700,
}));

const Footer = styled('div')(({ theme }) => ({
  ...theme.typography.body3M,
  color: theme.palette.black90.main,
  opacity: 0.7,
}));

const contentData = [
  {
    title: '친구 초대하기',
    content: (
      <>
        친구에게 SNS로
        <br />내 <Underline>추천코드를 공유</Underline>해주세요
      </>
    ),
    src: step1src,
  },
  {
    title: '추천코드 입력하기',
    content: (
      <>
        친구가 <Underline>추천코드를 입력</Underline>하면
        <br />
        나와 친구 모두 <Underline>응모권</Underline>을 받아요
      </>
    ),
    src: step2src,
  },
  {
    title: '응모하기',
    content: (
      <>
        응모권으로 <Underline>경품 응모</Underline>하고
        <br />
        <Underline>스타벅스 쿠폰</Underline>도 받아보세요
      </>
    ),
    src: step3src,
  },
];

const Description = () => {
  return (
    <Container>
      <div style={{ textAlign: 'center', padding: '20px 0' }}>
        <TitleTop>참여 방법</TitleTop>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 10 }}>
        {contentData.map(({ title, content, src }, index) => (
          <Card key={index}>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                justifyContent: 'center',
              }}>
              <div>
                <NumberIcon no={index + 1} /> <DescTitle>{title}</DescTitle>
              </div>
              <EventUTypography typographyKey="body3M">{content}</EventUTypography>
            </div>
            <CardImage src={src} alt={title} />
          </Card>
        ))}
      </div>
      <div style={{ textAlign: 'center' }}>
        <Footer>
          추천코드 입력 시 나와 친구 모두 응모권이 자동 발급됩니다.
          <br />
          ‘응모하기’ 또는 ‘경품 받기’를 통해 이벤트에 참여해보세요
        </Footer>
      </div>
    </Container>
  );
};

export default Description;
