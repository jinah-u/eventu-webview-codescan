import { ExplainFooter, EventUInput, EventUBtn } from 'components';
import * as C from '../benefit.style';
import * as S from './friendInvite.style';
import mainImg from 'assets/images/pages/friendInvite/image_page_main.png';
import footerText from 'assets/texts/explainFooterText.json';
import InputField from './components/InputField';
import { useState } from 'react';
const FriendInvit = () => {
  const [inviteCode, setInviteCode] = useState('ABC12DTTC6');
  return (
    <C.Container>
      <S.ImgContainer>
        <S.MainImg src={mainImg} alt={'추천인 입력시 1000p 모두 지급'} />
      </S.ImgContainer>
      <S.FormContainer>
        <InputField
          title={'초대해준 추천인 입력'}
          desc="영문, 숫자 임의의 조합 10자리를 입력해주세요">
          <S.InputContainer>
            <EventUInput placeholder="추천인 코드를 입력하세요" />
            <S.Btn disabled>확인</S.Btn>
          </S.InputContainer>
        </InputField>
        <S.CustomGap height={40} />
        <InputField title={'내 추천 코드'}>
          <S.InputContainer>
            <EventUInput readOnly value={inviteCode} />
            <S.Btn>복사</S.Btn>
          </S.InputContainer>
        </InputField>
        <S.CustomGap height={20} />
        <EventUBtn buttontype="primaryFilled">초대 코드 공유하기</EventUBtn>
      </S.FormContainer>
      <ExplainFooter
        title={footerText['friendInvite'].title}
        contents={footerText['friendInvite'].contents}
      />
    </C.Container>
  );
};
export default FriendInvit;
