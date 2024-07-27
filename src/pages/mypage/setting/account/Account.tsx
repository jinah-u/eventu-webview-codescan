import {
  MenuButton,
  MenuDivider,
  MenuItem,
  MenuList,
  MenuText,
  MenuWrapper,
} from '../setting/component/SettingMenu';
import { styled } from '@mui/material';
import { eventUColor } from '../../../../constants/colors';
import { ReactComponent as KakaoIcon } from 'assets/icons/ico_sns_kakao.svg';
import { ReactComponent as AppleIcon } from 'assets/icons/ico_sns_apple.svg';
import { useCheckSession } from 'queries/useMemberQuery';
import { useRoute } from 'hooks';
import { useCustomNavigate } from '../../../../hooks/useCustomNavigate';

const Container = styled('div')`
  padding: 0;
`;

const EmailWrapper = styled('div')`
  width: 100%;
  display: flex;
  justify-content: flex-start;
`;

const EmailLabel = styled('div')`
  font-family:
    Noto Sans KR,
    sans-serif;
  color: ${eventUColor.black90};
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  line-height: 24px;
  padding-right: 20px;
`;

const EmailText = styled('div')`
  font-family: Roboto;
  color: ${eventUColor.black60};
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
`;

const SNSIcon = styled('div')`
  font-family: Roboto;
  color: ${eventUColor.black30};
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
  position: absolute;
  right: 20px;
`;

const Account = () => {
  // const navigate = useRoute();
  const navigate = useCustomNavigate();
  const { data } = useCheckSession(true);

  const SnsIcon = () => {
    return data?.result.snsTypeCd === '104001' ? <KakaoIcon /> : <AppleIcon />;
  };

  const handleMovePage = (path: string) => {
    navigate(path);
  };

  return (
    <Container>
      <MenuList>
        <MenuWrapper>
          <MenuButton disabled divider>
            <EmailWrapper>
              <EmailLabel>이메일</EmailLabel>
              <EmailText>{data?.result.email}</EmailText>
              <SNSIcon>
                <SnsIcon />
              </SNSIcon>
            </EmailWrapper>
          </MenuButton>
        </MenuWrapper>
        <MenuItem title="휴대폰 번호" path="/mypage/setting/phone" onClick={handleMovePage} />
        <MenuItem title="회원 탈퇴" path="/mypage/setting/withdraw" onClick={handleMovePage} />
      </MenuList>
    </Container>
  );
};

export default Account;
