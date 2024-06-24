import EventUTypography from 'components/typography/EventUTypography';
import ListContainer from './ListContainer';
import MonthlyEventCard, { OneClickEventCardProps } from '../cards/MonthlyEventCard';
import { styled } from '@mui/material';
// import OneClickComponentBanner from 'components/banners/OneClickComponentBanner';

type MonthlyEventListType = 'default' | 'home';
interface MonthlyEventListProps {
  listType: MonthlyEventListType;
  onFinish: () => void;
  items: OneClickEventCardProps[] | undefined;
}
const MonthlyEventContent = styled('div')({ display: 'grid', gap: 16, margin: '20px 0' });
const MonthlyEventList = ({ listType = 'default', items, onFinish }: MonthlyEventListProps) => {
  const handleFinish = () => {
    onFinish();
  };
  return (
    !!items &&
    !!items.length && (
      <ListContainer
        isPadding={listType === 'home'}
        title={
          <EventUTypography typographyKey="body1B" colorKey="black90">
            매월 진행되는
            <EventUTypography typographyKey="body1B" colorKey="brand50">
              경품 이벤트
            </EventUTypography>
          </EventUTypography>
        }>
        <MonthlyEventContent>
          {items.map((item, index) => (
            <MonthlyEventCard key={index} {...item} onFinish={handleFinish} />
          ))}
        </MonthlyEventContent>
        {/*<OneClickComponentBanner />*/}
      </ListContainer>
    )
  );
};
export default MonthlyEventList;
