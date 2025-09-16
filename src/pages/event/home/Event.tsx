import EventMenu from './component/EventMenu';
import EventTabBanner from 'components/banners/EventTabBanner';
import * as S from './Event.style';
import { PostMessageService } from 'services';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { usePostMessage } from 'hooks';
import React, { useState } from 'react';
import EventUTypography from 'components/typography/EventUTypography';
import point from 'assets/images/pages/event/img_100p_label.png';
import live from 'assets/icons/ico_live.png';
import Tooltip from 'components/tooltips/Tooltip';
import { eventUColor } from 'constants/colors';
import { useCheckSessionWithoutIntercept } from 'queries/useMemberQuery';
import useEventQuery from 'queries/useEventQuery';
import { Search } from 'types';
import { SearchService } from 'services/searchService';
import { useQuery } from '@tanstack/react-query';

const EventPage = () => {
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);
  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;
  const { data: bonusPoint } = useEventQuery.useCheckBonusPointQuery(isLogin);

  //firebase analytics 이벤트탭 페이지 도달시
  React.useEffect(() => {
    logAnalyticsEvent({ eventName: 'view_fnb_event' });
  }, []);

  const navigate = useCustomNavigate();

  const goEndline = () => {
    logAnalyticsEvent({ eventName: 'click_deadline_event_page' });
    navigate('/event/endline');
  };
  const goBrandPrize = () => {
    logAnalyticsEvent({ eventName: 'click_reward_event_page' });
    navigate('/event/brand-prize');
  };
  const goApplyType = () => {
    logAnalyticsEvent({ eventName: 'click_category_event_page' });
    navigate('/event/apply-type');
  };
  const goEventHub = () => {
    logAnalyticsEvent({ eventName: 'click_promolist_page' });
    navigate('/eventHub');
  };
  const goEventWrite = async () => {
    logAnalyticsEvent({ eventName: 'click_regist_event_page' });
    navigate('/event/write/entry');
  };

  const [timestamp] = useState<number>(Date.now());
  const searchService = new SearchService();

  const searchKindsOfEvents = async (pageParam: number) => {
    const searchOptions: Search.SearchOptions = {
      index: 'event',
      queryType: 'kindsOfEvent',
      resultColumn: [
        'event_id',
        'event_nm',
        'apply_type_id',
        'apply_type_nm',
        'apply_platform_id',
        'apply_platform_nm',
        'event_start_dt',
        'event_end_dt',
        'keyword_ids',
        'keyword_nms',
        'thumbnail_img_url',
        'total_apply_member_cnt',
      ],
      timestamp: timestamp,
      applyTypeId: 0,
    };
    const start = pageParam === 1 ? 0 : 20 + (pageParam - 2) * 10;
    return searchService.getInfinitySearchResults({
      ...searchOptions,
      start: start,
      size: pageParam === 1 ? 20 : start === 9990 ? 9 : 10,
    });
  };

  const { data: applyTypeEventsCount } = useQuery({
    queryKey: ['eventCounts', 'applyType'],
    queryFn: async () => {
      const res = await searchKindsOfEvents(1);
      return res.total.value;
    },
    staleTime: 1000 * 60 * 5,
  });

  // const isWeekend = () => {
  //   const checkDate = new Date();
  //   const day = checkDate.getDay();
  //   // 0(일요일)이나 6(토요일)이면 주말
  //   return day === 0 || day === 6;
  // };

  const renderTooltip = () => {
    if (checkSession.isLoading) {
      return null;
    }
    if (!isLogin) {
      return (
        <Tooltip
          message="처음이라면 2배 적립"
          tooltipType="event-write-tooltip-not-login"
          padding="13px 10px"
          backgroundColor={eventUColor.black100}
          top="-38px"
          right="20px"
        />
      );
    }
    if (bonusPoint?.firstWrite) {
      return (
        <Tooltip
          message="처음이라면 2배 적립"
          tooltipType="event-write-tooltip-login"
          padding="13px 10px"
          backgroundColor={eventUColor.black100}
          top="-38px"
          right="20px"
        />
      );
    }
    if (bonusPoint?.weekend) {
      return (
        <Tooltip
          message="주말은 50P 추가 적립"
          tooltipType="event-write-tooltip"
          padding="13px 10px"
          backgroundColor={eventUColor.black100}
          top="-38px"
          right="20px"
        />
      );
    }
    return null;
  };

  return (
    <S.PageWrapper>
      <EventTabBanner />
      <S.EventHeader>
        <img src={live} alt="live" style={{ width: 41 }} />
        <EventUTypography typographyKey="body2M">
          지금 참여 가능한 이벤트 {Math.min(applyTypeEventsCount, 9999) || 0}건
        </EventUTypography>
      </S.EventHeader>
      <S.Divider />

      <S.Container>
        <EventUTypography typographyKey="subHeadingB">이벤트 참여</EventUTypography>
        <S.List>
          <S.MenuList>
            <EventMenu
              title="마감임박 이벤트"
              subTitle="놓치면 끝! 지금 바로 참여"
              icon={<S.FireIcon />}
              onClick={goEndline}
            />
            <EventMenu
              title="경품별 이벤트"
              subTitle="원하는 경품이 있으신가요?"
              icon={<S.GiftIcon />}
              onClick={goBrandPrize}
            />
            <EventMenu
              title="유형별 이벤트"
              subTitle="빠른 참여를 원하시나요?"
              icon={<S.HandIcon />}
              onClick={goApplyType}
            />
            <EventMenu
              title="이벤트U 모아보기"
              subTitle="앱 전용 이벤트는 여기서!"
              icon={<S.EventBoxIcon />}
              onClick={goEventHub}
            />
          </S.MenuList>
        </S.List>
      </S.Container>
      <S.EventWriteContainer
        onClick={() => {
          logAnalyticsEvent({ eventName: 'click_regist_event' });
          goEventWrite();
        }}>
        {renderTooltip()}
        <S.IconWithText>
          <S.WriteIcon />
          <EventUTypography typographyKey="subHeadingB" colorKey="white">
            이벤트 등록하기
          </EventUTypography>
        </S.IconWithText>
        <img src={point} alt="point" width={115} height={32} />
      </S.EventWriteContainer>
    </S.PageWrapper>
  );
};

export default EventPage;
