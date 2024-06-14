import { Box, styled } from '@mui/material';
import { EventUBtn, EventUInput } from 'components';
import { useRoute } from 'hooks';
import { useState } from 'react';

//TODO: 이벤트탭 작업자  강위찬

const EventContainer = styled('div')`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px;
`;

const EventPage = () => {
  const navigate = useRoute();

  const [eventId, setEventId] = useState<number>(1);

  const handleClickEventWrite = () => {
    navigate({ pathname: 'eventRegister' });
  };
  const handleClickEventDetail = () => {
    navigate({ pathname: 'eventDetail', option: { pathParams: { eventId } } });
  };

  return (
    <EventContainer>
      <EventUBtn buttontype="primaryFilled" onClick={handleClickEventWrite} fullWidth>
        이벤트 작성 페이지 바로가기
      </EventUBtn>
      <Box>
        <EventUBtn buttontype="primaryFilled" onClick={handleClickEventDetail}>
          이벤트 상세 페이지 바로가기
        </EventUBtn>
        <EventUInput
          type="number"
          value={eventId}
          min={1}
          style={{ width: 80 }}
          onChange={ev => setEventId(Number(ev.target.value))}
        />
      </Box>
    </EventContainer>
  );
};

export default EventPage;
