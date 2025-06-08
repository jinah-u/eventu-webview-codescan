import { Container, styled } from '@mui/material';
import { EventUBtn } from '../../../../components';
// import blast from '../../../../assets/images/pages/event/img_celebration_blast.png';
// import mobilePreview from '../../../../assets/images/pages/event/img_mobile_preview.png';
// import point from '../../../../assets/images/pages/event/img_icon_100p.png';
// import reward from '../../../../assets/images/pages/event/img_coin_reward_x2.png';
// import EventUTypography from '../../../../components/typography/EventUTypography';
import { useCustomNavigate } from '../../../../hooks/useCustomNavigate';
import { useTempSave } from '../../../../hooks/useTempSave.hook';
import { PostMessageService } from '../../../../services';
import useEventModal from '../../home/hook/useEventModal';
// import PrizeSlide from '../component/prizeMarquee';
// import EventUChip from '../../../../components/chips/EventUChip';
import { FooterContainer } from '../event.write.style';
import { eventStore } from 'stores';
import { useCheckSession } from '../../../../queries/useMemberQuery';
import entryImg from 'assets/images/pages/event/img_event_entry.png';
import { useEffect } from 'react';
import { usePostMessage } from 'hooks';

export const PageContainer = styled(Container)`
  background: ${({ theme }) => theme.palette.white.main};
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 20px;
  overscroll-behavior-x: contain;
  touch-action: pan-y;
  .background-image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .foreground-image {
    position: absolute; /* 부모 요소(.container)를 기준으로 위치 지정 */
    top: 50%; /* 부모 높이의 50% 지점 */
    left: 50%; /* 부모 너비의 50% 지점 */
    transform: translate(-50%, -50%); /* 이미지 자체 크기의 절반만큼 이동하여 중앙 정렬 */
    width: 238px; /* 100P 이미지의 너비 (필요에 따라 조절) */
    height: auto; /* 이미지 비율 유지 */
  }
`;

const ImageContainer = styled('div')`
  position: relative;
  margin-bottom: 66px;
`;
//
// const SlideSection = styled('div')`
//   padding: 40px 0;
// `;
//
// const MainMessage = styled('div')`
//   display: flex;
//   flex-direction: column;
//   align-items: center;
// `;
//
// const Description = styled('div')`
//   padding-top: 10px;
//   padding-bottom: 20px;
// `;

const msgService = new PostMessageService();

const EventWriteEntry = () => {
  const navigate = useCustomNavigate();
  const { openConfirmTempSave } = useEventModal(msgService);
  const tempSave = useTempSave(msgService);
  const { applyPlatforms } = eventStore();
  useCheckSession(true);
  const { logAnalyticsEvent } = usePostMessage(msgService);

  useEffect(() => {
    logAnalyticsEvent({ eventName: 'event_view_write' });
  }, []);

  const handleEventWriteBtnClick = async () => {
    localStorage.removeItem('temp-save-flag');
    const tempSaveData = await tempSave.get();
    if (tempSaveData) {
      const eventApplyPlatform = applyPlatforms.find(
        platform => platform.value === Number(tempSaveData.value.eventApplyPlatformId),
      );
      if (eventApplyPlatform?.label && tempSaveData.value.eventHost) {
        const actionName = await openConfirmTempSave(
          eventApplyPlatform.label,
          tempSaveData.value.eventHost,
        );
        if (actionName === 'pressConfirm') {
          const savedData = tempSaveData.value;
          localStorage.setItem('event-write-data', JSON.stringify(savedData));

          const savedStep = savedData.step || 1;
          const viewState = {};
          if (savedStep > 1) (viewState as any).step1 = true;
          if (savedStep > 2) (viewState as any).step2 = true;
          if (savedStep > 3) (viewState as any).step3 = true;

          localStorage.setItem('event-write-view-state', JSON.stringify(viewState));

          navigate(`/event/0/write/step1`);
        } else if (actionName === 'pressCancel') {
          handleNextPage();
        }
      }
    } else {
      handleNextPage();
    }
  };

  const handleNextPage = () => {
    localStorage.removeItem('event-write-data');
    localStorage.removeItem('event-write-view-state');
    tempSave.clear();
    navigate('/event/write/platform');
  };

  return (
    <PageContainer>
      <ImageContainer>
        <img src={entryImg} alt="" width="100%" />
      </ImageContainer>
      {/*<ImageContainer>
        <img src={blast} alt="" className="background-image" width="100%" />
        <img src={point} alt="" className="foreground-image" width="100%" />
      </ImageContainer>
      <MainMessage>
        <EventUTypography typographyKey="subHeadingB">알고 계신 이벤트를 등록하면</EventUTypography>
        <ChipTextWrap>
          <EventUChip label="100P" chiptype="filled4" />
          <EventUTypography typographyKey="subHeadingB">를 적립할 수 있어요!</EventUTypography>
        </ChipTextWrap>
      </MainMessage>
      <SlideSection>
        <PrizeSlide />
      </SlideSection>
      <MainMessage>
        <EventUTypography typographyKey="subHeadingB">처음 이벤트를 등록하신다면</EventUTypography>
        <ChipTextWrap>
          <EventUTypography typographyKey="subHeadingB">포인트를</EventUTypography>
          <EventUChip label="2배" chiptype="filled4" />
          <EventUTypography typographyKey="subHeadingB">로 드릴게요!</EventUTypography>
        </ChipTextWrap>
        <Description>
          <EventUTypography typographyKey="body2M" colorKey="brand50">
            주말에는 추가 적립도 해드려요!
          </EventUTypography>
        </Description>
      </MainMessage>

      <ImageContainer>
        <img src={reward} alt="" width="320" style={{ marginBottom: 40 }} />
      </ImageContainer>
      <MainMessage>
        <EventUTypography typographyKey="subHeadingB">적립한 포인트로</EventUTypography>
        <ChipTextWrap>
          <EventUChip label="행운경품 응모" chiptype="filled4" />
          <EventUTypography typographyKey="subHeadingB">를 해보세요!</EventUTypography>
        </ChipTextWrap>
        <Description>
          <EventUTypography typographyKey="body2M" colorKey="brand50">
            회원등급이 오르면 포인트가 더 많이 쌓여요
          </EventUTypography>
        </Description>
      </MainMessage>
      <ImageContainer style={{ marginBottom: 68 }}>
        <img src={mobilePreview} alt="" width="250" />
      </ImageContainer>*/}
      <FooterContainer>
        <EventUBtn buttontype="primaryFilled" fullWidth onClick={handleEventWriteBtnClick}>
          이벤트 게시글 등록하기
        </EventUBtn>
      </FooterContainer>
    </PageContainer>
  );
};

export default EventWriteEntry;
