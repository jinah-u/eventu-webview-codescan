import { useRoute } from 'hooks';
import EndlineEventBanner from './component/EndlineEventBanner';
import EventMenu from './component/EventMenu';
import { eventUColor } from 'constants/colors';
import { ReactComponent as GiftIcon } from 'assets/images/list/giveaway.svg';
import { ReactComponent as HandIcon } from 'assets/images/list/raised_hand.svg';
import { ReactComponent as WriteIcon } from 'assets/images/list/write_idea.svg';
import EventTabBanner from 'components/banners/EventTabBanner';
import * as S from './Event.style';

const EventPage = () => {
  // todo: check auth
  const isAuthed = true;
  const navigate = useRoute();
  const doAuthNavigate = (callback: () => unknown) =>
    isAuthed ? callback() : navigate({ pathname: 'login' });

  const handleClickEndline = () => {
    doAuthNavigate(() => alert('마감임박 이벤트로 이동'));
  };
  const handleClickBrandPrize = () => {
    doAuthNavigate(() => alert('경품별 이벤트로 이동'));
  };
  const handleClickApplyType = () => {
    doAuthNavigate(() => alert('참여별 이벤트로 이동'));
  };
  const handleClickEventWrite = () => {
    doAuthNavigate(() => navigate({ pathname: 'eventRegister' }));
  };

  return (
    <S.Container>
      <S.Stack divider={<S.Divider />}>
        <EndlineEventBanner onClickButton={handleClickEndline} />
        <S.List>
          <EventMenu
            subTitle={'원하시는 경품이 있으신가요?'}
            subTitleColor={eventUColor.red50}
            title={'경품별 이벤트'}
            icon={<GiftIcon width={46} height={46} />}
            onClick={handleClickBrandPrize}
          />
          <EventMenu
            subTitle={'빠른 이벤트 참여를 원하시나요?'}
            subTitleColor={eventUColor.blue50}
            title={'참여별 이벤트'}
            icon={<HandIcon width={46} height={46} />}
            onClick={handleClickApplyType}
          />
          <EventMenu
            subTitle={'이벤트 공유하고 포인트도 받고!'}
            subTitleColor={eventUColor.green50}
            title={'이벤트 글쓰기'}
            icon={<WriteIcon width={46} height={46} />}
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
