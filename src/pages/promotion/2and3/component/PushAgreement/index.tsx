import { styled } from '@mui/material';
import alertSrc from 'assets/images/pages/promotion/2and3/ic_alert.png';
import { EventUSwitch } from 'components';
import dayjs from 'dayjs';
import { usePostMessage } from 'hooks';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import usePromotionModal from 'pages/promotion/hook/usePromoModal';
import eventUQueryClient from 'queries/eventUQueryClient';
import { PostMessageService } from 'services';
import { snackbarStore } from 'stores';

const Container = styled('div')(({ theme }) => ({
  background: theme.palette.brand90.main,
  padding: '0 20px 10px 20px',
}));

const YellowCard = styled('div')(() => ({
  backgroundColor: '#F9F7B9',
  borderRadius: 20,
  padding: '20px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
}));

const AlertImage = styled('img')(() => ({
  width: 40,
  height: 40,
}));

const Description = styled('p')(({ theme }) => ({
  fontSize: 13,
  fontWeight: 700,
  fontFamily: 'Gmarket Sans TTF',
  color: theme.palette.black90.main,
  margin: 0,
}));

interface Props {
  isLogin: boolean;
  isMarketingPushAgreed: boolean;
}

const PushAgreement = ({ isLogin, isMarketingPushAgreed }: Props) => {
  const msgService = new PostMessageService();
  const postMessage = usePostMessage(msgService);
  const { openToSnackbar } = snackbarStore();
  const { openConfirmMarketingPush, openAlertMarketingPush } = usePromotionModal(msgService);
  const navigate = useCustomNavigate();

  const handleClickToggle = async (ev: React.ChangeEvent<HTMLInputElement>) => {
    if (!isLogin) {
      return navigate('/loginBridge');
    }
    const isTurnOn = ev.target.checked;
    if (isTurnOn) {
      if (await openConfirmMarketingPush()) {
        const result = await postMessage.updateMarketingPush('Y');
        if (result.payload.subscribeYn === 'Y') {
          await openAlertMarketingPush();
        }
      }
    } else {
      const result = await postMessage.updateMarketingPush('N');
      if (result.payload.subscribeYn === 'N') {
        openToSnackbar(
          `[이벤트U] ${dayjs().format('YYYY-MM-DD')}\n마케팅 정보 수신 동의가 거부되었습니다.`,
        );
      }
    }
    eventUQueryClient.invalidateQueries({ queryKey: ['auth', 'checkSessionWithoutIntercept'] });
  };

  return (
    <Container>
      <YellowCard>
        <div style={{ display: 'flex', gap: 10 }}>
          <AlertImage src={alertSrc} />
          <Description>
            이벤트 소식과 혜택을
            <br />
            푸시로 보내드려요
          </Description>
        </div>
        <EventUSwitch onChange={handleClickToggle} checked={isMarketingPushAgreed} />
      </YellowCard>
    </Container>
  );
};

export default PushAgreement;
