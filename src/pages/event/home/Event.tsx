import { useAppStorage, useRoute } from 'hooks';
import EndlineEventBanner from './component/EndlineEventBanner';
import EventMenu from './component/EventMenu';
import EventTabBanner from 'components/banners/EventTabBanner';
import * as S from './Event.style';
import useEventModal from './hook/useEventModal';
import { PostMessageService } from 'services';
import { useTempSave } from 'hooks/useTempSave.hook';

const EventPage = () => {
  const msgService = new PostMessageService();
  // todo: check auth
  const isAuthed = true;
  const navigate = useRoute();
  const tempSave = useTempSave(msgService);
  const { openConfirmTempSave } = useEventModal(msgService);

  const doAuthNavigate = (callback: () => unknown) =>
    isAuthed ? callback() : navigate({ pathname: 'login' });

  const handleClickEndline = () => {
    doAuthNavigate(() => navigate({ pathname: 'endline' }));
  };
  const handleClickBrandPrize = () => {
    doAuthNavigate(() => navigate({ pathname: 'brandPrize' }));
  };
  const handleClickApplyType = () => {
    doAuthNavigate(() => navigate({ pathname: 'applyType' }));
  };
  const handleClickEventWrite = async () => {
    const tempSaveData = await tempSave.get();
    if (!tempSaveData) {
      return doAuthNavigate(() => {
        navigate({ pathname: 'eventRegister' });
      });
    }

    // 임시 저장 데이터를 사용하시겠습니까?
    const isConfirm = await openConfirmTempSave();
    await tempSave.clear();

    if (isConfirm) {
      return doAuthNavigate(() => {
        navigate({
          pathname: 'eventRegister',
          option: { state: { detailFormValues: tempSaveData.value } },
        });
      });
    } else {
      return doAuthNavigate(() => {
        navigate({ pathname: 'eventRegister' });
      });
    }
  };

  return (
    <S.Container>
      <S.Stack divider={<S.Divider />}>
        <EndlineEventBanner onClickButton={handleClickEndline} />
        <S.List>
          <EventMenu
            subTitle={'원하시는 경품이 있으신가요?'}
            subTitleColor="#FF6868"
            title={'경품별 이벤트'}
            icon={<S.GiftIcon />}
            onClick={handleClickBrandPrize}
          />
          <EventMenu
            subTitle={'빠른 이벤트 참여를 원하시나요?'}
            subTitleColor="#6180FA"
            title={'참여별 이벤트'}
            icon={<S.HandIcon />}
            onClick={handleClickApplyType}
          />
          <EventMenu
            subTitle={'이벤트 공유하고 포인트도 받고!'}
            subTitleColor="#67BD22"
            title={'이벤트 글쓰기'}
            icon={<S.WriteIcon />}
            onClick={handleClickEventWrite}
            style={{ marginBottom: 8 }}
          />
          <EventTabBanner />
        </S.List>
      </S.Stack>
    </S.Container>
  );
};

export default EventPage;
