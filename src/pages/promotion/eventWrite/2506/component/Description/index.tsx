import { styled } from '@mui/material';
import NumberIcon from 'pages/promotion/component/Icons/NumberIcon';
import step1ImgSrc from 'assets/images/pages/promotion/eventWrite/desc_step_1.png';
import step2ImgSrc from 'assets/images/pages/promotion/eventWrite/desc_step_2.png';

const S = {
  Container: styled('div')(({ theme }) => ({
    backgroundColor: theme.palette.brand90.main,
    borderRadius: 40,
    padding: 10,
  })),
  Title: styled('div')(({ theme }) => ({
    color: theme.palette.white.main,
    ...theme.typography.heading3B,
    fontFamily: 'Gmarket Sans TTF',
    padding: '10px 0px 20px 0px',
    textAlign: 'center',
  })),
  StepContainer: styled('div')(() => ({
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  })),
  StepWrapper: styled('div')(({ theme }) => ({
    backgroundColor: theme.palette.white.main,
    borderRadius: 30,
    padding: '0px 20px',
    display: 'flex',
    justifyContent: 'space-between',
  })),
  StepDesc: styled('div')(({}) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    justifyContent: 'center',
  })),
  StepTitle: styled('div')(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: 7,
    ...theme.typography.body1B,
    fontFamily: 'Gmarket Sans TTF',
    color: theme.palette.black90.main,
  })),
  StepContent: styled('div')(({ theme }) => ({
    color: theme.palette.black70.main,
    ...theme.typography.body3M,
  })),
  StepImage: styled('img')(({ theme }) => ({ width: 98, height: 114 })),
};

const stepContents = [
  {
    title: <>이벤트 등록하기</>,
    content: (
      <>
        공유하고 싶은 이벤트를
        <br />
        5건 등록해주세요
      </>
    ),
    imgSrc: step1ImgSrc,
  },
  {
    title: '제작된 커피 받기',
    content: (
      <>
        등록한 5건의 이벤트가 검수
        <br />
        완료되면 커피를 받을 수 있어요
      </>
    ),
    imgSrc: step2ImgSrc,
  },
];

const Description = () => {
  return (
    <S.Container>
      <S.Title>참여 방법</S.Title>
      <S.StepContainer>
        {stepContents.map(({ title, content, imgSrc }, idx) => (
          <S.StepWrapper key={imgSrc}>
            <S.StepDesc>
              <S.StepTitle>
                <NumberIcon no={idx + 1} />
                {title}
              </S.StepTitle>
              <S.StepContent>{content}</S.StepContent>
            </S.StepDesc>
            <S.StepImage src={imgSrc} />
          </S.StepWrapper>
        ))}
      </S.StepContainer>
    </S.Container>
  );
};

export default Description;
