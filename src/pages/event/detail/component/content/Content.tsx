import { Container, Skeleton, styled } from '@mui/material';
import { EventUChip, EventUTypography } from 'components';
import { eventApplyTypeStore } from 'stores';
import eventAnnouncementTypeStore from 'stores/eventAnnouncementType.store';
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
    `,
    ContentLine2: styled(Container)``,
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
  eventDetail?: Event.Response.Detail | null;
  isLoading?: boolean;
}
const Content = ({ eventDetail, isLoading }: ContentProps) => {
  const eventContent = eventDetail?.eventContent || '';
  const eventHint = eventDetail?.eventHint || '';
  const keywordList = eventDetail?.keywordList || [];

  const { eventApplyTypes } = eventApplyTypeStore();
  const { eventAnnouncementTypes } = eventAnnouncementTypeStore();

  const chipList = [
    // 이벤트 경품
    ...keywordList.map(k => k.keywordNm),
    // 참여 유형
    eventApplyTypes.find(t => t.value === eventDetail?.eventApplyTypeId)?.label,
    // 발표 유형
    eventAnnouncementTypes.find(t => t.value === eventDetail?.eventAnnouncementTypeId)?.label,
  ].filter(e => !!e);

  return (
    <S.Containers.Content>
      <S.Containers.ContentLine1>
        <EventUTypography typographyKey="body1" colorKey="black90">
          {!isLoading && eventContent}
          {isLoading && (
            <>
              <Skeleton />
              <Skeleton />
            </>
          )}
        </EventUTypography>
      </S.Containers.ContentLine1>
      {eventHint && (
        <S.Containers.ContentLine2>
          <EventUTypography typographyKey="body1" colorKey="black90">
            {eventHint}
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
