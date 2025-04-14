import { useRef } from 'react';
import BannerTop from './component/BannerTop';
import Description from './component/Description';
import FixedBottom from './component/FixedBottom';
import FixedTop from './component/FixedTop';
import Footer from './component/Footer';
import Invitation from './component/Invitation';
import PushAgreement from './component/PushAgreement';
import Section1 from './component/Section1';
import Section2 from './component/Section2';
import { useCheckSessionWithoutIntercept, useGetMyInviteCode } from 'queries/useMemberQuery';
import { PostMessageService } from 'services';
import { usePostMessage } from 'hooks';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { copyToClipboard } from 'utils/clipboard';

const Promo2And3Page = () => {
  const msgService = new PostMessageService();
  const inputRef = useRef<HTMLInputElement>(null);
  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;
  const myCode = useGetMyInviteCode(isLogin);
  const { shareSheet: openShareSheet } = usePostMessage(msgService);
  const navigate = useCustomNavigate();
  const nickname = checkSession.data?.data?.result?.nickname || '';
  const myInvitationCode = myCode.data?.result?.inviteCd || '';

  const onClickCopy = () => {
    if (!isLogin) {
      return navigate('/loginBridge');
    }
    copyToClipboard(myInvitationCode);
  };
  const onClickShare = () => {
    onClickCopy();
    openShareSheet({
      message: [
        '🎉 {100만원 상품권}, {스타벅스} 당첨!',
        '친구와 이벤트U에서 경품에 도전하세요.',
        '',
        '▼ 지금 참여하기 ▼',
        '링크따야함',
        '추천코드: ' + myInvitationCode,
        '',
        '이벤트 페이지에서 추천코드를 입력해주세요.',
      ].join('\n'),
    });
  };

  const onClickWriteCode = () => {
    inputRef.current?.focus();
  };

  return (
    <div style={{ paddingBottom: 74 }}>
      <BannerTop />
      <Section1 isLogin={isLogin} nickname={nickname} onClickShare={onClickShare} />
      <Section2 isLogin={isLogin} />
      <Description />
      <Invitation onClickCopy={onClickCopy} ref={inputRef} myInvitationCode={myInvitationCode} />
      <PushAgreement
        isLogin={isLogin}
        isMarketingPushAgreed={checkSession.data?.data?.result?.marketingYn === 'Y'}
      />
      <Footer />
      <FixedTop />
      <FixedBottom onClickShare={onClickShare} onClickWriteCode={onClickWriteCode} />
    </div>
  );
};

export default Promo2And3Page;
