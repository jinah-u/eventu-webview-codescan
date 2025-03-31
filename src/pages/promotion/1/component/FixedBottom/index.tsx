import { styled } from '@mui/material';
import { EventUBtn, EventUIconBtn } from 'components';
import { FixedBottomContainer } from 'components/containers/FixedContainer';
import { ReactComponent as ShareIcon } from 'assets/icons/secondary_ico_share.svg';
import { Promotion1Props } from '../..';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { PostMessageService } from 'services';
import useModal from '../../hook/useModal';
import { useCheckSessionM } from 'queries/useMemberQuery';
import { usePostMessage } from 'hooks';

const Container = styled(FixedBottomContainer)(({ theme }) => ({
  backgroundColor: theme.palette.white.main,
  padding: '8px 10px !important',
  display: 'flex',
  alignItems: 'center',
  gap: 4,
}));

const FixedBottom = ({ isLogin, isApplicationPeriod }: Promotion1Props) => {
  const msgService = new PostMessageService();
  const navigate = useCustomNavigate();
  const { openAlertPromotionEnded } = useModal(msgService);
  const { shareSheet: openShareSheet } = usePostMessage(msgService);
  const { mutateAsync: tryLogin } = useCheckSessionM();

  const handleClickRegister = () => {
    if (!isApplicationPeriod) {
      return openAlertPromotionEnded();
    }
    if (!isLogin) {
      return tryLogin();
    }

    navigate('/event');
  };

  const handleClickShare = () => {
    if (!isApplicationPeriod) {
      return openAlertPromotionEnded();
    }

    openShareSheet({
      message: ['이벤트 등록하고 커피 받자!', '▼ 커피 받으러 가기 ▼', 'https://abr.ge/or8hlm'].join(
        '\n',
      ),
    });
  };

  return (
    <Container>
      <EventUIconBtn outline style={{ borderColor: 'transparent' }} onClick={handleClickShare}>
        <ShareIcon />
      </EventUIconBtn>
      <EventUBtn buttontype="primaryFilled" fullWidth onClick={handleClickRegister}>
        이벤트 등록하러 가기
      </EventUBtn>
    </Container>
  );
};

export default FixedBottom;
