import { styled } from '@mui/material';
import { CSSProperties, PropsWithChildren } from 'react';

/* 리스트 타입 */
type EventUListType =
  | 'default'
  | 'eventList'
  | 'pointList'
  | 'storyKeywordList'
  | 'notificationList'
  | 'magazineList'
  | 'benefitHomeList';
export type ListStyleProps = Pick<
  CSSProperties,
  'display' | 'gap' | 'flexDirection' | 'margin' | 'padding'
>;
interface BasicListStyleProps {
  gap?: number;
  flexDirection?: 'column' | 'row';
}
type EventUListStyleRecord = Record<EventUListType, BasicListStyleProps>;
/* 리스트 타입이 정해진 경우 props로 전달, 지정하지 않을 경우 default: gap: 0 */
interface EventUListProps extends ListStyleProps {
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
  benefitHomeList: {
    gap: 30,
    flexDirection: 'column',
  },
  magazineList: {},
};
const BasicList = styled('div')<ListStyleProps>(
  ({ display, gap, flexDirection, margin, padding }) => ({
    display,
    margin,
    padding,
    flexDirection,
    gap,
  }),
);
const EventUList = ({ children, listType, ...props }: PropsWithChildren<EventUListProps>) => (
  <BasicList
    gap={listType ? eventUListStyle[listType].gap : props.gap}
    flexDirection={listType ? eventUListStyle[listType].flexDirection : props.flexDirection}
    {...props}>
    {children}
  </BasicList>
);
export default EventUList;
