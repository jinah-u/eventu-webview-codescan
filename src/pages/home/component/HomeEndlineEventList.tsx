import EventCard from 'components/cards/EventCard';
import { HomeList, HomeListHeader } from '../../../components/lists/homeList/HomeList';
import { styled } from '@mui/material';
import { useEffect, useState } from 'react';
import { Search } from 'types';
import useSearchQuery from 'queries/useSearchQuery';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import dayjs from 'dayjs';
import { ReactComponent as HourglassIcon } from 'assets/icons/ico_hourglass.svg';
import { HomeListHeaderSkeleton } from 'components/skeletons/HomeListSkeleton';
import EventCardListSkeleton from 'components/skeletons/EventCardListSkeleton';
import { parserUtils } from 'utils';
import { useCheckSessionWithoutIntercept } from 'queries/useMemberQuery';
import AdBanner from 'components/ads/banner';
import { PostMessageService } from '../../../services';
import { usePostMessage } from '../../../hooks';

const EventContents = styled('div')({
  display: 'grid',
  gap: 16,
});
const Highlight = styled('span')(({ theme }) => ({
  ...theme.typography.subHeadingB,
  color: theme.palette.brand50.main,
}));

const HomeEndlineEventList = () => {
  const navigate = useCustomNavigate();
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);
  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;

  const { mutateAsync: search, isPending } = useSearchQuery.useGetSearchResultQuery();
  const [total, setTotal] = useState<number>(0);
  const [eventList, setEventList] = useState<Search.SearchEventResponse[]>();

  useEffect(() => {
    search({
      index: 'event',
      queryType: 'endlineEvent',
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
        'block_yn',
        'delete_yn',
        'total_apply_member_cnt',
      ],
      size: 3,
      randomSeed: Date.now(),
    }).then(res => {
      if (!!res.result) {
        setTotal(res.result.hits.total.value);
        setEventList(res.result.hits.hits.map((item: any) => ({ ...item._source })));
      }
    });
  }, [search]);

  return (
    <>
      {isPending && (
        <HomeList>
          <HomeListHeaderSkeleton />
          <EventCardListSkeleton listSize={3} isSearch />
        </HomeList>
      )}
      {!isPending && !!eventList && eventList.length > 0 && (
        <HomeList>
          <HomeListHeader
            title={
              <>
                마감임박 이벤트 <Highlight>{parserUtils.toLimitedString(total, 9999)}</Highlight>건
              </>
            }
            titleIcon={<HourglassIcon />}
            link="이벤트 보러가기"
            onClickLink={() => {
              logAnalyticsEvent({ eventName: 'click_deadline_event_page' });
              navigate(`/event/endline`);
            }}
          />
          <EventContents>
            {eventList.map(
              ({
                event_id,
                event_nm,
                apply_platform_id,
                apply_platform_nm,
                apply_type_id,
                apply_type_nm,
                block_yn,
                delete_yn,
                event_end_dt,
                event_start_dt,
                keyword_ids,
                keyword_nms,
                register_member_id,
                thumbnail_img_url,
                total_apply_member_cnt,
              }) => (
                <EventCard
                  key={event_id}
                  onClick={() => {
                    logAnalyticsEvent({ eventName: 'click_event', params: { event_id } });
                    navigate(`/event/${event_id}`);
                  }}
                  eventApplyType={apply_type_id || 0}
                  eventApplyPlatform={apply_platform_id || 0}
                  image={thumbnail_img_url}
                  eventEndDt={event_end_dt ? dayjs.unix(event_end_dt) : dayjs()}
                  eventNm={event_nm || ''}
                  participants={total_apply_member_cnt || 0}
                  prizeList={keyword_nms?.slice(1, -1).split('],[') || []}
                />
              ),
            )}
            {
              <AdBanner
                placementCd={isLogin ? '201011' : '201012'}
                sspVariant="nameTag"
                style={{ borderRadius: 20, overflow: 'hidden' }}
              />
            }
          </EventContents>
        </HomeList>
      )}
    </>
  );
};
export default HomeEndlineEventList;
