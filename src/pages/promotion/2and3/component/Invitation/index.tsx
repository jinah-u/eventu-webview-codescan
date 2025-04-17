import { styled } from '@mui/material';
import chatSrc from 'assets/images/pages/promotion/2and3/ic_chat.png';
import { EventUInput } from 'components';
import BlackBtn from 'pages/promotion/component/inputs/BlackBtn';
import usePromotionModal from 'pages/promotion/hook/usePromoModal';
import { useRegisterInviteCode } from 'queries/useMemberQuery';
import { forwardRef, useState } from 'react';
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
  backgroundColor: theme.palette.white.main,
  borderRadius: 20,
  padding: 20,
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
  myInviteCode: string;
  isLogin: boolean;
  onClickCopy: () => void;
}

const Invitation = forwardRef<HTMLInputElement, Props>(
  ({ onClickCopy, myInviteCode, isLogin }, ref) => {
    const msgService = new PostMessageService();
    const [inviteCode, setInviteCode] = useState('');
    const { mutateAsync: registerInviteCode } = useRegisterInviteCode();
    const openSnackbar = snackbarStore(state => state.openToSnackbar);
    const { openInviteCodeRegistered } = usePromotionModal(msgService);

    const handleSubmit = () => {
      registerInviteCode(inviteCode).then(res => {
        if (res.code === '000000') {
          openInviteCodeRegistered();
        } else {
          const errorMsg = res.messages.at(0);
          openSnackbar(errorMsg);
        }
      });
    };

    return (
      <Container>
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
              placeholder={isLogin ? '추천 코드를 입력하세요' : '로그인 후 입력 가능해요'}
              disabled={!isLogin}
              maxLength={10}
              onChange={ev => setInviteCode(ev.target.value)}
              value={inviteCode}
              ref={ref}
            />
            <BlackBtn disabled={inviteCode.length < 10} onClick={handleSubmit}>
              확인
            </BlackBtn>
          </div>
        </Card>
      </Container>
    );
  },
);

export default Invitation;
