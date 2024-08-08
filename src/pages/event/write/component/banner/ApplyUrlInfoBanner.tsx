import { Box, styled } from '@mui/material';
import { ReactComponent as InfoIcon } from 'assets/icons/ico_info.svg';
import { ReactComponent as CloseIcon } from 'assets/icons/ico_close.svg';
import { eventUColor } from 'constants/colors';

const S = {
  Container: styled('div')`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    border-radius: 12px;
    padding: 16px 20px 16px 20px;
    background-color: ${({ theme }) => theme.palette.brand5.main};
  `,
  Desc: styled('div')(({ theme }) => ({
    ...theme.typography.body3,
    color: theme.palette.black60.main,
    textAlign: 'left',
  })),
};

interface ApplyUrlInfoBannerProps {
  onClickClose?: () => any;
}
const ApplyUrlInfoBanner = ({ onClickClose }: ApplyUrlInfoBannerProps) => {
  return (
    <S.Container>
      <Box width={20}>
        <InfoIcon color={eventUColor.black40} width={20} height={20} />
      </Box>
      <Box>
        <S.Desc>
          이미 게시된 중복 이벤트는 공유가 불가능해요! 정확한 확인을 위하여 주소 입력은 URL 복사 후
          붙여넣기를 권장합니다.
        </S.Desc>
      </Box>
      <Box width={16}>
        <CloseIcon color={eventUColor.black40} width={16} height={16} onClick={onClickClose} />
      </Box>
    </S.Container>
  );
};

export default ApplyUrlInfoBanner;
