import { EventUBtn, EventUCheckbox, EventUTypography } from '../../../../components';
import useWindowOpenNavigate from '../../../../hooks/useWindowOpenNavigate.hook';
import { TERMS_CD } from '../../../../constants/cs';
import { useEffect, useState } from 'react';
import { useCustomNavigate } from '../../../../hooks/useCustomNavigate';
import { PageContainer, TitleContainer } from '../event.write.style';
import box from 'assets/images/pages/event/img_add_event_content4.png';
import { styled } from '@mui/material';
import { FixedBottomContainer } from '../../../../components/containers/FixedContainer';
import imgEventBg from 'assets/images/pages/event/img_event_bg.png';
import { PostMessageService } from 'services';
import { usePostMessage } from 'hooks';

const DescriptionContainer = styled('div')`
  padding: 0 20px;
`;

const TermsContainer = styled('div')`
  padding: 8px 20px;
  //background-color: ${({ theme }) => theme.palette.black4.main};
  //margin: 0 20px;
  border-top: 1px solid ${({ theme }) => theme.palette.black6.main};
  width: 100%;
  //height: 6px;
  position: fixed;
  bottom: 72.5px;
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
  //height: 320px;
  border-radius: 12px;
  height: calc(100vh - 291px);
  background: url(${imgEventBg}) no-repeat bottom center;
  background-size: contain;
`;

export const FooterContainer = styled(FixedBottomContainer)`
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 0;
  background-color: ${({ theme }) => theme.palette.white.main};
  border: 0;
  //border-top: 1px solid ${({ theme }) => theme.palette.black6.main};
`;

const EventWriteTerms = () => {
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);
  const navigate = useCustomNavigate();
  const { openNavigate } = useWindowOpenNavigate();

  const [isChecked, setIsChecked] = useState<boolean>(false); // useState 사용

  useEffect(() => {
    logAnalyticsEvent({ eventName: 'event_view_write_terms' });
  }, []);

  const handleNextPage = () => {
    const currentData = JSON.parse(localStorage.getItem('event-write-data') || '{}');
    const newData = {
      ...currentData,
      isGuidelineChecked: isChecked,
    };
    localStorage.setItem('event-write-data', JSON.stringify(newData));
    navigate(`/event/0/write/step1`);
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
        <EventUTypography typographyKey="subHeadingB" colorKey="brand50">
          정보 입력
          <EventUTypography typographyKey="subHeadingB" inline>
            이 필요해요
          </EventUTypography>
        </EventUTypography>
      </TitleContainer>
      <DescriptionContainer>
        <EventUTypography typographyKey="body2">
          매 항목을 입력할 때마다{' '}
          <EventUTypography typographyKey="body2B" colorKey="brand50" inline>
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
        <img src={box} alt="" style={{ width: '200px' }} />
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
