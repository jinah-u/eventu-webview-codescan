import { styled } from '@mui/material';
import chatSrc from 'assets/images/pages/promotion/2and3/ic_chat.png';
import { EventUInput, EventUTypography } from 'components';
import { usePostMessage } from 'hooks';
import { useThrottle } from 'hooks/useThrottle';
import BlackBtn from 'pages/promotion/component/inputs/BlackBtn';
import usePromotionModal from 'pages/promotion/hook/usePromoModal';
import eventUQueryClient from 'queries/eventUQueryClient';
import promotionQueryKeys from 'queries/queryKeys/promotionQueryKeys';
import { useRegisterInviteCode } from 'queries/useMemberQuery';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { PostMessageService } from 'services';
import { snackbarStore } from 'stores';

const Container = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.brand90.main,
  padding: '10px 20px 20px 20px',
}));

const MainTitle = styled('span')(({ theme }) => ({
  ...theme.typography.heading3B,
  fontFamily: 'Gmarket Sans TTF',
  color: theme.palette.white.main,
}));

const ChatIcon = styled('img')(() => ({
  width: 90,
  height: 90,
}));

const Card = styled('div')(({ theme }) => ({
  position: 'relative',
  backgroundColor: theme.palette.white.main,
  borderRadius: 20,
  padding: 20,
}));

const CardCover = styled('div')(({ theme }) => ({
  ...theme.typography.heading3B,
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  padding: 20,
  backgroundColor: `rgba(0, 0, 0, 0.7)`,
  color: theme.palette.white.main,
  borderRadius: 20,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 10,
}));

const FieldTitle = styled('div')(({ theme }) => ({
  ...theme.typography.body1B,
  fontFamily: 'Gmarket Sans TTF',
  color: theme.palette.black90.main,
  marginBottom: 8,
}));

const FieldInput = styled(EventUInput)(({ theme }) => ({
  ...theme.typography.body2B,
  width: '100%',
  color: theme.palette.brand50.main,
  '::placeholder': {
    color: theme.palette.black30.main,
  },
  ':focus': {
    border: `2px solid ${theme.palette.brand50.main}`,
  },
  ':disabled': {
    color: theme.palette.brand50.main,
    backgroundColor: theme.palette.black2.main,
    opacity: 1,
  },
}));

interface Props {
  inputRef: React.RefObject<HTMLInputElement>;
  containerRef: React.RefObject<HTMLDivElement>;
  myInviteCode: string;
  isLogin: boolean;
  isApplicationPeriod: boolean;
  onClickCopy: () => void;
}

const Invitation = ({
  onClickCopy,
  myInviteCode,
  isLogin,
  isApplicationPeriod,
  inputRef,
  containerRef,
}: Props) => {
  const msgService = new PostMessageService();
  const [inviteCode, setInviteCode] = useState('');
  const params = useParams();
  const { mutateAsync: registerInviteCode } = useRegisterInviteCode();
  const openSnackbar = snackbarStore(state => state.openToSnackbar);
  const { openInviteCodeRegistered } = usePromotionModal(msgService);
  const { logAnalyticsEvent } = usePostMessage(msgService);
  const throttle = useThrottle();

  useEffect(() => {
    const initInviteCode = params.cd;
    initInviteCode && setInviteCode(initInviteCode);
  }, [params]);

  const handleSubmit = async () => {
    registerInviteCode(inviteCode).then(async res => {
      if (res.code === '000000') {
        logAnalyticsEvent({
          eventName: 'invite_view_referrercomplete_popup',
          params: {
            user_referral_code: myInviteCode,
            page_url: '/promotion/2and3',
            promo_id: '2and3',
          },
        });
        await openInviteCodeRegistered();
        eventUQueryClient.invalidateQueries({ queryKey: promotionQueryKeys._def });
      } else {
        const errorMsg = res.messages.at(0);
        openSnackbar(errorMsg);
        logAnalyticsEvent({
          eventName: 'invite_view_referrer_failure_popup',
          params: {
            page_url: '/promotion/2and3',
            promo_id: '2and3',
            failure_reason: errorMsg,
          },
        });
      }
    });
  };

  const renderCover = () => {
    return <CardCover>참여 마감</CardCover>;
  };

  return (
    <Container ref={containerRef}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <MainTitle>
          지금 친구 초대하고
          <br />
          이벤트 참여하세요
        </MainTitle>
        <ChatIcon src={chatSrc} />
      </div>
      <Card>
        <FieldTitle>내 추천코드</FieldTitle>
        <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
          <FieldInput placeholder="로그인 후 확인 가능해요" disabled value={myInviteCode} />
          <BlackBtn onClick={onClickCopy}>복사하기</BlackBtn>
        </div>
        <FieldTitle>추천코드 입력</FieldTitle>
        <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
          <FieldInput
            placeholder={isLogin ? '추천코드를 입력하세요' : '로그인 후 입력 가능해요'}
            disabled={!isLogin}
            maxLength={10}
            onChange={ev => setInviteCode(ev.target.value)}
            value={isLogin ? inviteCode : ''}
            ref={inputRef}
          />
          <BlackBtn
            disabled={inviteCode.length < 10 || !isLogin}
            onClick={throttle(handleSubmit, 500)}>
            확인
          </BlackBtn>
        </div>
        <div style={{ textAlign: 'center' }}>
          <EventUTypography typographyKey="body3M" colorKey="black40">
            영문, 숫자 임의의 조합 10자리를 입력해주세요
            <br />
            가입 후 최초 1회만 등록 가능해요
          </EventUTypography>
        </div>
        {!isApplicationPeriod && renderCover()}
      </Card>
    </Container>
  );
};

export default Invitation;
