import { Container, styled } from '@mui/material';
import { UseQueryResult } from '@tanstack/react-query';
import { EventUChip, EventUTypography } from 'components';
import { eventStore } from 'stores';
import { Event } from 'types/event';

const S = {
  Containers: {
    Content: styled(Container)`
      display: flex;
      flex-direction: column;
      gap: 32px;
    `,
    ContentLine1: styled(Container)`
      white-space: pre-wrap;
      word-break: break-word;
    `,
    ContentLine2: styled(Container)`
      word-break: break-word;
    `,
    ContentLine3: styled(Container)`
      display: flex;
      gap: 8px;
      white-space: nowrap;
      overflow-x: scroll;

      &::-webkit-scrollbar {
        display: none;
      }
    `,
  },
};

interface ContentProps {
  eventDetail: UseQueryResult<Event.Response.Detail, Error>;
}
const Content = ({ eventDetail }: ContentProps) => {
  if (!eventDetail.data) {
    return <></>;
  }

  const { applyTypes, announcementTypes } = eventStore();

  const keywordList = eventDetail.data.keywordList || [];
  const chipList = [
    // 이벤트 경품
    ...keywordList.map(k => k.keywordNm),
    // 참여 유형
    applyTypes.find(t => t.value === eventDetail.data.eventApplyTypeId)?.label,
    // 발표 유형
    announcementTypes.find(t => t.value === eventDetail.data.eventAnnouncementTypeId)?.label,
  ].filter(e => !!e);

  return (
    <S.Containers.Content>
      <S.Containers.ContentLine1>
        <EventUTypography typographyKey="body1" colorKey="black90">
          {eventDetail.data.eventContent}
        </EventUTypography>
      </S.Containers.ContentLine1>
      {!!eventDetail.data.eventHint && (
        <S.Containers.ContentLine2>
          <EventUTypography typographyKey="body1" colorKey="black90">
            {eventDetail.data.eventHint}
          </EventUTypography>
        </S.Containers.ContentLine2>
      )}
      <S.Containers.ContentLine3>
        {chipList.map(e => (
          <EventUChip chiptype="filled" key={e} label={e} />
        ))}
      </S.Containers.ContentLine3>
    </S.Containers.Content>
  );
};

export default Content;
