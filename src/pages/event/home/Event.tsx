import EndlineEventBanner from './component/EndlineEventBanner';
import EventMenu from './component/EventMenu';
import EventTabBanner from 'components/banners/EventTabBanner';
import * as S from './Event.style';
import useEventModal from './hook/useEventModal';
import { PostMessageService } from 'services';
import { useTempSave } from 'hooks/useTempSave.hook';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { parserUtils } from 'utils';

const EventPage = () => {
  const msgService = new PostMessageService();

  const navigate = useCustomNavigate();
  const tempSave = useTempSave(msgService);
  const { openConfirmTempSave } = useEventModal(msgService);

  const goEndline = () => navigate('/event/endline');
  const goBrandPrize = () => navigate('/event/brand-prize');
  const goApplyType = () => navigate('/event/apply-type');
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
        <EventMenu
          subTitle={'원하시는 경품이 있으신가요?'}
          subTitleColor="#FF6868"
          title={'경품별 이벤트'}
          icon={<S.GiftIcon />}
          onClick={goBrandPrize}
        />
        <EventMenu
          subTitle={'빠른 이벤트 참여를 원하시나요?'}
          subTitleColor="#6180FA"
          title={'참여별 이벤트'}
          icon={<S.HandIcon />}
          onClick={goApplyType}
        />
        <EventMenu
          subTitle={'이벤트 공유하고 포인트도 받고!'}
          subTitleColor="#67BD22"
          title={'이벤트 글쓰기'}
          icon={<S.WriteIcon />}
          onClick={goEventWrite}
          style={{ marginBottom: 8 }}
        />
        <EventTabBanner />
      </S.List>
    </S.Container>
  );
};

export default EventPage;
