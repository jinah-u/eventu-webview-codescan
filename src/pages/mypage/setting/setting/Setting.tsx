import { useModal, usePostMessage } from 'hooks';
import { MenuItem, MenuList } from './component/SettingMenu';
import { styled } from '@mui/material';
import { PostMessageService } from 'services';
import { eventUColor } from 'constants/colors';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import MemberService from 'services/memberService';
import { useTempSave } from 'hooks/useTempSave.hook';
import React from 'react';
import useLock from '../../../../hooks/useLock.hook';

const Container = styled('div')`
  padding: 0;
`;

const SettingPage = () => {
  const postMessageService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(postMessageService);

  const navigate = useCustomNavigate();
  const { openConfirm } = useModal(postMessageService);
  const memberService = new MemberService();
  const { clear } = useTempSave(postMessageService);
  const { lock, activeLock } = useLock();

  //firebase analytics 설정 페이지 도달시
  React.useEffect(() => {
    logAnalyticsEvent({ eventName: 'settings_view' });
  }, []);

  const handleMovePage = (path: string) => {
    navigate(path);
  };

  const handleMovePushPage = () => {
    if (lock) return;
    activeLock();
    postMessageService.postMessage({ type: 'open-push-setting', payload: {} });
  };

  const handleLogout = async () => {
    let confirm;
    if (postMessageService.isWebView) {
      confirm =
        (await openConfirm({
          title: [],
          description: [
            {
              content: '로그아웃 하시겠어요?',
              fontSize: '18px',
              color: eventUColor.black90,
              fontFamily: 'Noto Sans KR',
              fontWeight: '700',
            },
          ],
          btns: [
            { title: '취소', btnType: 'primaryOutline' },
            { title: '확인', btnType: 'primaryFilled' },
          ],
        })) === 'pressConfirm';
    } else {
      confirm = window.confirm('로그아웃 하시겠어요?');
    }

    if (confirm) {
      //firebase analytics  로그아웃팝업에서 [확인]버튼 클릭시
      logAnalyticsEvent({ eventName: 'logout_click' });

      const payload = {};
      await clear();
      memberService.logout().finally(() => {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        postMessageService.postMessage({ type: 'log-out', payload });
      });
    }
  };

  return (
    <Container>
      <MenuList>
        <MenuItem title="계정관리" path="/mypage/setting/account" onClick={handleMovePage} />
        <MenuItem title="알림" onClick={handleMovePushPage} />
        <span>testDeploy</span>
        <MenuItem title="공지사항" path="/mypage/setting/notice" onClick={handleMovePage} />
        <MenuItem title="약관 및 정책" path="/mypage/setting/terms" onClick={handleMovePage} />
        <MenuItem title="고객센터" path="/mypage/setting/faq" onClick={handleMovePage} />
        <MenuItem title="버전" secondary={`v${window.Platform?.version || '0.0'}`} />
        <MenuItem title="로그아웃" onClick={handleLogout} />
      </MenuList>
    </Container>
  );
};

export default SettingPage;
