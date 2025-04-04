import { styled } from '@mui/material';
import { EventUBtn, EventUIconBtn } from 'components';
import { FixedBottomContainer } from 'components/containers/FixedContainer';
import { ReactComponent as ShareIcon } from 'assets/icons/secondary_ico_share.svg';
import { Promotion1Props } from '../..';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { PostMessageService } from 'services';
import { usePostMessage } from 'hooks';
import usePromotionModal from 'pages/promotion/hook/usePromoModal';
import dayjs from 'dayjs';

const Container = styled(FixedBottomContainer)(({ theme }) => ({
  backgroundColor: theme.palette.white.main,
  padding: '8px 10px !important',
  display: 'flex',
  alignItems: 'center',
  gap: 4,
}));

const FixedBottom = ({ isLogin, applyStartDtm, applyEndDtm }: Promotion1Props) => {
  const msgService = new PostMessageService();
  const navigate = useCustomNavigate();
  const { openPromotionEnded } = usePromotionModal(msgService);
  const { shareSheet: openShareSheet } = usePostMessage(msgService);

  const handleClickRegister = () => {
    const now = dayjs();
    if (!applyStartDtm || !applyEndDtm || now.isBefore(applyStartDtm) || now.isAfter(applyEndDtm)) {
      return openPromotionEnded();
    }
    if (!isLogin) {
      return navigate('/loginBridge');
    }

    window.open('/event');
  };

  const handleClickShare = () => {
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
