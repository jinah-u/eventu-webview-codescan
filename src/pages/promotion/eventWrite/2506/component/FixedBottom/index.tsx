import { styled } from '@mui/material';
import { EventUBtn, EventUIconBtn } from 'components';
import { FixedBottomContainer } from 'components/containers/FixedContainer';
import { ReactComponent as ShareIcon } from 'assets/icons/secondary_ico_share.svg';
import { Promotion1Props } from '../..';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { PostMessageService } from 'services';
import { usePostMessage } from 'hooks';
import usePromotionModal from '../../hook/usePromoModal';

const Container = styled(FixedBottomContainer)(({ theme }) => ({
  backgroundColor: theme.palette.white.main,
  borderTop: `1px solid ${theme.palette.black6.main}`,
  padding: '8px 10px !important',
  display: 'flex',
  alignItems: 'center',
  gap: 4,
}));

const FixedBottom = ({ isLogin, isApplicationPeriod }: Promotion1Props) => {
  const msgService = new PostMessageService();
  const navigate = useCustomNavigate();
  const { openPromotionEnded } = usePromotionModal(msgService);
  const { shareSheet: openShareSheet, logAnalyticsEvent } = usePostMessage(msgService);

  const handleClickRegister = () => {
    logAnalyticsEvent({
      eventName: 'click_participate_promotion',
      params: { promotion_id: 1, cta_text: '이벤트 등록하러 가기' },
    });

    if (!isApplicationPeriod) {
      return openPromotionEnded();
    }
    if (!isLogin) {
      return navigate('/loginBridge');
    }

    window.open('/event/write/entry');
  };

  const handleClickShare = () => {
    logAnalyticsEvent({
      eventName: 'click_share',
      params: { promotion_id: 1 },
    });
    openShareSheet({
      message: [
        '🤎 커피 받아가세요! - 이벤트 등록하면 포인트에 커피까지!? 👀',
        '',
        '▼ 지금 받으러 가기 ▼',
        'https://abr.ge/hr41z1',
      ].join('\n'),
    });
  };

  return (
    <Container>
      <EventUIconBtn outline style={{ borderColor: 'transparent' }} onClick={handleClickShare}>
        <ShareIcon />
      </EventUIconBtn>
      <EventUBtn buttontype="primaryFilled" fullWidth onClick={handleClickRegister}>
        이벤트 등록하러 가기
      </EventUBtn>
    </Container>
  );
};

export default FixedBottom;
