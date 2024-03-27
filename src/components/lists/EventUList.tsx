import styled from '@emotion/styled';
import { PropsWithChildren } from 'react';

/* 리스트 타입 */
type EventUListType =
  | 'default'
  | 'eventList'
  | 'pointList'
  | 'storyKeywordList'
  | 'notificationList';
interface BasicListStyleProps {
  gap?: number;
  flexDirection?: 'column' | 'row';
}
type EventUListStyleRecord = Record<EventUListType, BasicListStyleProps>;
/* 리스트 타입이 정해진 경우 props로 전달, 지정하지 않을 경우 default: gap: 0 */
interface EventUListProps {
  listType?: EventUListType;
}
const eventUListStyle: EventUListStyleRecord = {
  default: {
    flexDirection: 'row',
  },
  eventList: {
    gap: 18,
    flexDirection: 'column',
  },
  pointList: {
    gap: 20,
    flexDirection: 'column',
  },
  storyKeywordList: {
    gap: 20,
    flexDirection: 'row',
  },
  notificationList: {
    gap: 12,
    flexDirection: 'column',
  },
};
const BasicList = styled.div<BasicListStyleProps>(({ gap, flexDirection }) => ({
  display: 'flex',
  ...(flexDirection && { flexDirection: flexDirection }),
  ...(gap && { gap: `${gap}px` }),
}));
const EventUList = ({ children, listType = 'default' }: PropsWithChildren<EventUListProps>) => (
  <BasicList
    gap={eventUListStyle[listType].gap}
    flexDirection={eventUListStyle[listType].flexDirection}>
    {children}
  </BasicList>
);
export default EventUList;
