import { useModal, useRoute } from 'hooks';
import { MenuItem, MenuList } from './component/SettingMenu';
import { styled } from '@mui/material';
import { PostMessageService } from 'services';

const Container = styled('div')`
  padding: 0;
`;

const postMessageService = new PostMessageService();

const SettingPage = () => {
  const navigate = useRoute();
  const { openConfirm } = useModal(postMessageService);

  const handleMovePage = (path: string) => {
    navigate({ pathname: path as any });
  };

  const handleMovePushPage = (path: string) => {
    postMessageService.postMessage({ type: 'open-push-setting', payload: {} });
  };

  const handleLogout = async () => {
    let confirm = false;
    console.warn('postMessageService.isWebView :: ', postMessageService.isWebView);
    if (postMessageService.isWebView) {
      confirm =
        (await openConfirm({
          title: [],
          description: [{ content: '로그아웃 하시겠어요?' }],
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
      postMessageService.postMessage({ type: 'log-out', payload });
    }
  };

  return (
    <Container>
      <MenuList>
        <MenuItem title="계정관리" path="settingAccount" onClick={handleMovePage} />
        <MenuItem title="알림" onClick={handleMovePushPage} />
        <MenuItem title="공지사항" path="notice" onClick={handleMovePage} />
        <MenuItem title="약관 및 정책" path="terms" onClick={handleMovePage} />
        <MenuItem title="고객센터" path="faq" onClick={handleMovePage} />
        <MenuItem title="버전" secondary={`v${window.Platform?.version || '0.0'}`} />
        <MenuItem title="로그아웃" onClick={handleLogout} />
      </MenuList>
    </Container>
  );
};

export default SettingPage;
