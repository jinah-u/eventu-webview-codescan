import { EventUBtn, EventUCheckbox, EventUTypography } from '../../../../components';
import useWindowOpenNavigate from '../../../../hooks/useWindowOpenNavigate.hook';
import { TERMS_CD } from '../../../../constants/cs';
import { useState } from 'react';
import { useCustomNavigate } from '../../../../hooks/useCustomNavigate';
import { ChipTextWrap, FooterContainer, PageContainer, TitleContainer } from '../event.write.style';
import EventUChip from '../../../../components/chips/EventUChip';
import box from 'assets/images/pages/event/img_add_event_content4.png';
import { styled } from '@mui/material';

const DescriptionContainer = styled('div')`
  gap: 10px;
  padding: 10px 20px;
`;

const TermsContainer = styled('div')`
  padding: 7px 16px;
  border-radius: 12px;
  background-color: ${({ theme }) => theme.palette.black4.main};
  margin: 0 20px;
`;

export const Guideline = styled('span')(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.black90.main,
}));

export const GuidelineBlue = styled('span')(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.brand50.main,
  textDecoration: 'underline',
  fontWeight: 500,
}));

const ImageContainer = styled('div')`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 320px;
  border-radius: 12px;
  padding: 80px 0;
`;

const EventWriteTerms = () => {
  const navigate = useCustomNavigate();
  const { openNavigate } = useWindowOpenNavigate();

  const [isChecked, setIsChecked] = useState<boolean>(false); // useState 사용

  const handleNextPage = () => {
    navigate('/event/0/write/step1', {
      state: { ...(window as any).__eventuLocationState__, isGuidelineChecked: isChecked },
    });
  };

  const handleNextButtonClick = () => {
    // 버튼 클릭 핸들러 추가
    handleNextPage();
  };

  return (
    // form 태그 제거
    <PageContainer>
      <TitleContainer>
        <EventUTypography typographyKey="subHeadingB">지금부터 이벤트</EventUTypography>
        <ChipTextWrap>
          <EventUChip chiptype="filled4" label="정보 입력" />
          <EventUTypography typographyKey="subHeadingB">이 필요해요</EventUTypography>
        </ChipTextWrap>
      </TitleContainer>
      <DescriptionContainer>
        <EventUTypography typographyKey="body2">
          매 항목을 입력할 때마다{' '}
          <EventUTypography typographyKey="body2B" inline>
            포인트
          </EventUTypography>
          가 쌓여요
          <br />
          정성스럽게 입력한 이벤트는 추가 적립
          <br />
          기회도 있으니 도전해보세요!
        </EventUTypography>
      </DescriptionContainer>
      <ImageContainer>
        <img src={box} alt="" style={{ width: '200px', height: '100%' }} />
      </ImageContainer>
      <TermsContainer>
        <EventUCheckbox
          label={
            <Guideline>
              <GuidelineBlue
                onClick={async ev => {
                  ev.preventDefault();
                  openNavigate(`/mypage/setting/terms/${TERMS_CD.TERM_OF_EVENT_WRITE}`);
                }}>
                이벤트 등록 약관
              </GuidelineBlue>
              을 확인했어요
            </Guideline>
          }
          checked={isChecked} // useState 상태 사용
          onChange={ev => setIsChecked((ev.target as HTMLInputElement).checked)} // onChange 핸들러 추가, 타입 단언
        />
      </TermsContainer>
      <FooterContainer>
        <EventUBtn
          // type="submit" 제거
          buttontype="primaryFilled"
          fullWidth
          disabled={!isChecked} // useState 상태 사용
          onClick={handleNextButtonClick} // 직접 핸들러 연결
        >
          다음
        </EventUBtn>
      </FooterContainer>
    </PageContainer>
    // </form> // form 태그 제거
  );
};

export default EventWriteTerms;
