import { styled } from '@mui/material';
import chatSrc from 'assets/images/pages/promotion/2and3/ic_chat.png';
import { EventUInput } from 'components';
import BlackBtn from 'pages/promotion/component/inputs/BlackBtn';
import { forwardRef, useState } from 'react';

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
    color: theme.palette.black90.main,
    backgroundColor: theme.palette.black2.main,
    opacity: 1,
  },
}));

interface Props {
  onClickCopy: () => void;
  myInvitationCode: string;
}

const Invitation = forwardRef<HTMLInputElement, Props>(({ onClickCopy, myInvitationCode }, ref) => {
  const [inputValue, setInputValue] = useState('');

  const handleChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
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
          <FieldInput placeholder="로그인 후 확인 가능해요" disabled value={myInvitationCode} />
          <BlackBtn onClick={onClickCopy}>복사하기</BlackBtn>
        </div>
        <FieldTitle>초대해준 추천인 입력</FieldTitle>
        <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
          <FieldInput
            placeholder="추천 코드를 입력하세요"
            maxLength={10}
            onChange={handleChangeInput}
            value={inputValue}
            ref={ref}
          />
          <BlackBtn disabled={inputValue.length < 10}>확인</BlackBtn>
        </div>
      </Card>
    </Container>
  );
});

export default Invitation;
