import EventCard, { EventCardProps } from 'components/cards/EventCard';
import ListContainer from './ListContainer';
import { styled } from '@mui/material';
import EventUTypography from 'components/typography/EventUTypography';
import { useRoute } from '../../hooks';
import { useCustomNavigate } from '../../hooks/useCustomNavigate';

type EventListType = 'default' | 'home';

interface EventListProps {
  listType: EventListType;
  items?: EventCardProps[];
  total: number;
}
const EventContents = styled('div')({
  display: 'grid',
  margin: '20px 0',
  gap: 16,
});
const EventList = ({ listType, items, total }: EventListProps) => {
  const navigate = useCustomNavigate();

  return (
    <ListContainer
      isPadding={listType === 'home'}
      title={
        <EventUTypography typographyKey="body1B" colorKey="black90">
          이제 곧 사라지는 이벤트{' '}
          <EventUTypography typographyKey="body1B" colorKey="brand50">
            {total}
          </EventUTypography>
          건
        </EventUTypography>
      }
      bottomBtnTitle="마감임박 이벤트 보러가기"
      bottomBtnOnClick={() => navigate('/event/endline')}
      bottomBtnDisabled={total === 0}>
      <EventContents>
        {items?.map(({ onClick, ...item }, index) => (
          <EventCard key={index} onClick={onClick} {...item} />
        ))}
      </EventContents>
    </ListContainer>
  );
};
export default EventList;
