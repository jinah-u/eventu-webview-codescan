import EventCard from 'components/cards/EventCard';
import ListContainer from '../../../components/lists/ListContainer';
import { styled } from '@mui/material';
import EventUTypography from 'components/typography/EventUTypography';
import { useEffect, useState } from 'react';
import { SearchEventResponse } from 'Search';
import useSearchQuery from 'queries/useSearchQuery';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import dayjs from 'dayjs';
import { ReactComponent as WaveHandIcon } from 'assets/icons/ico_wavehand.svg';

const EventContents = styled('div')({
  display: 'grid',
  margin: '0 20px',
  gap: 16,
});
const HomeEndlineEventList = () => {
  const navigate = useCustomNavigate();

  const { mutateAsync: search } = useSearchQuery.useGetSearchResultQuery();
  const [total, setTotal] = useState<number>(0);
  const [eventList, setEventList] = useState<SearchEventResponse[]>();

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
      ],
      size: 3,
    }).then(res => {
      setTotal(res.result.hits.total.value);
      setEventList(res.result.hits.hits.map((item: any) => ({ ...item._source })));
    });
  }, [search]);

  return (
    <>
      {!!eventList && eventList.length > 0 && (
        <ListContainer
          title={
            <>
              곧 사라지는 이벤트{' '}
              <EventUTypography typographyKey="body1B" colorKey="brand50">
                {Math.min(total, 9999)}
              </EventUTypography>
              건
            </>
          }
          titleIcon={<WaveHandIcon />}
          link="마감임박 이벤트"
          onClickLink={() => navigate(`/event/endline`)}>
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
              }) => (
                <EventCard
                  key={event_id}
                  onClick={() => navigate(`/event/${event_id}`)}
                  eventApplyType={apply_type_id || 0}
                  eventApplyPlatform={apply_platform_id || 0}
                  image={thumbnail_img_url}
                  eventEndDt={event_end_dt ? dayjs.unix(event_end_dt) : dayjs()}
                  eventNm={event_nm || ''}
                  // todo: get applicant count from search service
                  participants={0}
                  prizeList={
                    keyword_nms
                      ? keyword_nms.split(',').map(nm => nm.substring(1, nm.length - 1))
                      : []
                  }
                />
              ),
            )}
          </EventContents>
        </ListContainer>
      )}
    </>
  );
};
export default HomeEndlineEventList;
