import { Card, CardMedia, CardMediaProps, CardProps, styled } from '@mui/material';
import dayjs from 'dayjs';
import defaultImage from 'assets/images/card/default_one_click_event.png';
import dateTimeUtils from 'utils/dateTimeUtils';

export interface OneClickEventCardProps extends CardProps {
  endDt: dayjs.Dayjs;
  eventNm: string;
  image?: string;
}
interface CountdownProps {
  endDt: dayjs.Dayjs;
}
interface CountdownItemProps {
  itemName: string;
  displayItem: number;
}
const OneClickEventCardStyle = styled(Card)({
  padding: '20px 0 0',
  display: 'flex',
  flexDirection: 'column',
});
const CountdownContainer = styled('div')({
  textAlign: 'center',
  justifyContent: 'center',
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 60px)',
  gap: 6,
});
const CountdownItem = ({ itemName, displayItem }: CountdownItemProps) => {
  const CountdownItemStyle = styled('div')({});
  const ItemName = styled('div')(({ theme }) => ({
    ...theme.typography.body2,
    color: theme.palette.black50.main,
  }));
  const DisplayItem = styled('div')(({ theme }) => ({ ...theme.typography.heading1 }));
  return (
    <CountdownItemStyle>
      <ItemName>{itemName}</ItemName>
      <DisplayItem>{displayItem}</DisplayItem>
    </CountdownItemStyle>
  );
};
const EventCountdown = ({ endDt }: CountdownProps) => {
  return (
    <CountdownContainer>
      <CountdownItem
        itemName="일"
        displayItem={dateTimeUtils.timeRemainingCalculator(endDt, 'day')}
      />
      <CountdownItem
        itemName="시간"
        displayItem={dateTimeUtils.timeRemainingCalculator(endDt, 'hour')}
      />
      <CountdownItem
        itemName="분"
        displayItem={dateTimeUtils.timeRemainingCalculator(endDt, 'minute')}
      />
      <CountdownItem
        itemName="초"
        displayItem={dateTimeUtils.timeRemainingCalculator(endDt, 'second')}
      />
    </CountdownContainer>
  );
};
const EventImage = styled(CardMedia)<CardMediaProps>({ borderRadius: 0 });
const OneClickEventCard = ({
  endDt,
  eventNm,
  image = defaultImage,
  ...props
}: OneClickEventCardProps) => {
  return (
    <OneClickEventCardStyle {...props}>
      <EventCountdown endDt={endDt} />
      <EventImage src={image} />
    </OneClickEventCardStyle>
  );
};
export default OneClickEventCard;
