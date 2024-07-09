import { useRoute } from 'hooks';
import EndlineEventBanner from './component/EndlineEventBanner';
import EventMenu from './component/EventMenu';
import { ReactComponent as GiftIcon } from 'assets/images/list/giveaway.svg';
import { ReactComponent as HandIcon } from 'assets/images/list/raised_hand.svg';
import { ReactComponent as WriteIcon } from 'assets/images/list/write_idea.svg';
import EventTabBanner from 'components/banners/EventTabBanner';
import * as S from './Event.style';
import useTempSave from 'hooks/useTempSave.hook';
import useEventModal from './hook/useEventModal';
import { PostMessageService } from 'services';

const EventPage = () => {
  const msgService = new PostMessageService();
  // todo: check auth
  const isAuthed = true;
  const navigate = useRoute();
  const tempSave = useTempSave();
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
    const detailFormValues = await tempSave.getValue();

    if (!!detailFormValues) {
      const isConfirm = await openConfirmTempSave();
      tempSave.clearValue();

      if (isConfirm) {
        return doAuthNavigate(() => {
          navigate({ pathname: 'eventRegister', option: { state: { detailFormValues } } });
        });
      }
    }

    doAuthNavigate(() => {
      navigate({ pathname: 'eventRegister' });
    });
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
