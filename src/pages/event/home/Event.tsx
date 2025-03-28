import EndlineEventBanner from './component/EndlineEventBanner';
import EventMenu from './component/EventMenu';
import EventTabBanner from 'components/banners/EventTabBanner';
import * as S from './Event.style';
import useEventModal from './hook/useEventModal';
import { PostMessageService } from 'services';
import { useTempSave } from 'hooks/useTempSave.hook';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { parserUtils } from 'utils';
import WritingEventMenu from './component/WritingEventMenu';
import { usePostMessage } from 'hooks';
import React from 'react';

const EventPage = () => {
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  //firebase analytics 이벤트탭 페이지 도달시
  React.useEffect(() => {
    logAnalyticsEvent({ eventName: 'event_view_list' });
  }, []);

  const navigate = useCustomNavigate();
  const tempSave = useTempSave(msgService);
  const { openConfirmTempSave } = useEventModal(msgService);

  const goEndline = () => navigate('/event/endline');
  const goBrandPrize = () => navigate('/event/brand-prize');
  const goApplyType = () => navigate('/event/apply-type');
  const goEventHub = () => navigate('/eventHub');
  const goEventWrite = async () => {
    const tempSaveData = await tempSave.get();
    if (!tempSaveData) {
      navigate('/event/0/write/apply-url');
      return;
    }

    // 임시 저장 데이터를 사용하시겠습니까?
    const actionName = await openConfirmTempSave();
    if (actionName === 'pressConfirm') {
      navigate(`/event/0/write/apply-url?initValues=${parserUtils.encode(tempSaveData.value)}`);
    } else if (actionName === 'pressCancel') {
      await tempSave.clear();
      navigate('/event/0/write/apply-url');
    }
  };

  return (
    <S.Container>
      <S.List>
        <EndlineEventBanner onClickButton={goEndline} />
        <WritingEventMenu
          title={'이벤트 글쓰기'}
          subTitle={'이벤트 공유하고 포인트도 받고!'}
          icon={<S.WriteIcon />}
          onClick={goEventWrite}
        />
        <S.MenuList>
          <EventMenu
            subTitle={'원하는 경품이 있으신가요?'}
            title={'경품별 이벤트'}
            icon={<S.GiftIcon />}
            onClick={goBrandPrize}
          />
          <EventMenu
            subTitle={'빠른 참여를 원하시나요?'}
            title={'유형별 이벤트'}
            icon={<S.HandIcon />}
            onClick={goApplyType}
          />
          {/*TODO 아이콘 변경*/}
          <EventMenu
            subTitle="앱 전용 이벤트는 여기서!"
            title="이벤트U 모아보기"
            icon={<S.HandIcon />}
            onClick={goEventHub}
          />
        </S.MenuList>
        <EventTabBanner />
      </S.List>
    </S.Container>
  );
};

export default EventPage;
