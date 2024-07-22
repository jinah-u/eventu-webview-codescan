import { Card, CardMedia, CardMediaProps, CardProps, styled } from '@mui/material';
import dayjs from 'dayjs';
import defaultImage from 'assets/images/card/default_one_click_event.png';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRoute } from '../../hooks';

export interface OneClickEventCardProps extends CardProps {
  eventId: number;
  endDt: dayjs.Dayjs;
  eventNm: string;
  image?: string;
  onFinish?: () => void;
}
interface CountdownProps {
  endDt: dayjs.Dayjs;
  onFinish: () => void;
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
const EventCountdown = ({ endDt, onFinish }: CountdownProps) => {
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = dayjs();
      const diff = endDt.diff(now);

      if (diff <= 0) {
        clearInterval(interval);
        onFinish();
        setCountdown({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        });
      } else {
        const duration = dayjs.duration(diff);
        setCountdown({
          days: duration.days(),
          hours: duration.hours(),
          minutes: duration.minutes(),
          seconds: duration.seconds(),
        });
      }
    }, 1000);
  }, [endDt, onFinish]);

  return (
    <CountdownContainer>
      <CountdownItem itemName="일" displayItem={countdown.days} />
      <CountdownItem itemName="시간" displayItem={countdown.hours} />
      <CountdownItem itemName="분" displayItem={countdown.minutes} />
      <CountdownItem itemName="초" displayItem={countdown.seconds} />
    </CountdownContainer>
  );
};
const EventImage = styled(CardMedia)<CardMediaProps>({ borderRadius: 0 });
const MonthlyEventCard = ({
  endDt,
  eventNm,
  eventId,
  image = defaultImage,
  onFinish,
  ...props
}: OneClickEventCardProps) => {
  const navigate = useRoute();
  //const navigate = useNavigate();

  const handleFinish = () => {
    onFinish && onFinish();
  };

  const handleMoveDetail = (eventId: number) => {
    //navigate(`/monthly-event/inprogress/${eventId}`);
    navigate({ pathname: 'monthlyEvent', option: { pathParams: { eventId } } });
  };

  return (
    <OneClickEventCardStyle {...props} onClick={() => handleMoveDetail(eventId)}>
      <EventCountdown endDt={endDt} onFinish={handleFinish} />
      <EventImage src={image} />
    </OneClickEventCardStyle>
  );
};
export default MonthlyEventCard;
