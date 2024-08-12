import { useModal } from 'hooks';
import { MenuItem, MenuList } from './component/SettingMenu';
import { styled } from '@mui/material';
import { PostMessageService } from 'services';
import { eventUColor } from '../../../../constants/colors';
import { useCustomNavigate } from '../../../../hooks/useCustomNavigate';
import MemberService from '../../../../services/memberService';

const Container = styled('div')`
  padding: 0;
`;

const SettingPage = () => {
  const postMessageService = new PostMessageService();
  const navigate = useCustomNavigate();
  const { openConfirm } = useModal(postMessageService);
  const memberService = new MemberService();

  const handleMovePage = (path: string) => {
    navigate(path);
  };

  const handleMovePushPage = (path: string) => {
    postMessageService.postMessage({ type: 'open-push-setting', payload: {} });
  };

  const handleLogout = async () => {
    let confirm = false;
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
      const payload = {};
      if (postMessageService.isWebView) {
        postMessageService.postMessage({ type: 'log-out', payload });
      } else if (process.env.REACT_APP_REST_ENV !== 'PROD') {
        memberService.logout().finally(() => {
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
          navigate('/home');
        });
      }
    }
  };

  return (
    <Container>
      <MenuList>
        <MenuItem title="계정관리" path="/mypage/setting/account" onClick={handleMovePage} />
        <MenuItem title="알림" onClick={handleMovePushPage} />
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
