import { Card, CardMedia, CardMediaProps, CardProps, styled } from '@mui/material';
import dayjs from 'dayjs';
import defaultImage from 'assets/images/card/default_one_click_event.png';
import { useEffect, useState } from 'react';
import { useCustomNavigate } from '../../hooks/useCustomNavigate';
import { PostMessageService } from 'services';
import { usePostMessage } from 'hooks';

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
export const OneClickEventCardStyle = styled(Card)({
  padding: '20px 0 0',
  display: 'flex',
  flexDirection: 'column',
});
export const CountdownContainer = styled('div')({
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
        // const duration = dayjs.duration(diff);
        // setCountdown({
        //   days: duration.asDays(),
        //   hours: duration.asDays().hours(),
        //   minutes: duration.minutes(),
        //   seconds: duration.seconds(),
        // });

        const duration = dayjs.duration(diff);
        const totalHours = Math.floor(duration.asHours());
        setCountdown({
          days: Math.floor(totalHours / 24),
          hours: totalHours % 24,
          minutes: duration.minutes(),
          seconds: duration.seconds(),
        });
      }
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [endDt, onFinish]);

  return (
    <CountdownContainer style={{ transform: 'translateZ(0)' }}>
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
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  const navigate = useCustomNavigate();

  const handleFinish = () => {
    onFinish && onFinish();
  };

  const handleMoveDetail = (eventId: number) => {
    //firebase analytics 매월진행되는 경품이벤트 경품 배너 클릭 시
    logAnalyticsEvent({
      eventName: 'click_draw',
      params: { draw_id: eventId },
    });

    navigate(`/monthly-event/inprogress/${eventId}`);
  };

  return (
    <OneClickEventCardStyle {...props} onClick={() => handleMoveDetail(eventId)}>
      <EventCountdown endDt={endDt} onFinish={handleFinish} />
      <EventImage src={image} />
    </OneClickEventCardStyle>
  );
};
export default MonthlyEventCard;
