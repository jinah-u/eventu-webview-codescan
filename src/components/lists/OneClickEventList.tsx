import EventUTypography from 'components/typography/EventUTypography';
import ListContainer from './ListContainer';
import OneClickEventCard, { OneClickEventCardProps } from 'components/cards/OneClickEventCard';
import { styled } from '@mui/material';
import OneClickComponentBanner from 'components/banners/OneClickComponentBanner';

type OneClickEventListType = 'default' | 'home';
interface OneClickEventListProps {
  listType: OneClickEventListType;
  items: OneClickEventCardProps[];
}
const OneClickContent = styled('div')({ display: 'grid', gap: 16, margin: '20px 0' });
const OneClickEventList = ({ listType = 'default', items }: OneClickEventListProps) => {
  return (
    <ListContainer
      isPadding={listType === 'home'}
      title={
        <EventUTypography typographyKey="body1B" colorKey="black90">
          매월 진행되는
          <EventUTypography typographyKey="body1B" colorKey="brand50">
            원클릭 이벤트
          </EventUTypography>
        </EventUTypography>
      }>
      <OneClickContent>
        {items.map((item, index) => (
          <OneClickEventCard key={index} {...item} />
        ))}
      </OneClickContent>
      <OneClickComponentBanner />
    </ListContainer>
  );
};
export default OneClickEventList;
