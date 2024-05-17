import { styled } from '@mui/material';
import { ReactComponent as InfoIcon } from 'assets/icons/ico_info.svg';
import { ReactComponent as CloseIcon } from 'assets/icons/ico_close.svg';
import { EventUTypography } from 'components';
import { eventUColor } from 'constants/colors';

const S = {
  ApplyUrlInfoBanner: styled('div')`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    border-radius: 12px;
    padding: 16px 20px 16px 20px;
    background-color: ${({ theme }) => theme.palette.brand5.main};
  `,
};

interface ApplyUrlInfoBannerProps {
  onClickClose?: () => any;
}
const ApplyUrlInfoBanner = ({ onClickClose }: ApplyUrlInfoBannerProps) => {
  return (
    <S.ApplyUrlInfoBanner>
      <div style={{ width: 20 }}>
        <InfoIcon color={eventUColor.black40} width={20} height={20} />
      </div>
      <EventUTypography typographyKey="body3" colorKey="black60">
        이미 게시된 중복 이벤트는 공유가 불가능해요! 정확한 확인을 위하여 주소 입력은 URL 복사 후
        붙여넣기를 권장합니다.
      </EventUTypography>
      <div style={{ width: 20 }}>
        <CloseIcon color={eventUColor.black40} width={20} height={20} onClick={onClickClose} />
      </div>
    </S.ApplyUrlInfoBanner>
  );
};

export default ApplyUrlInfoBanner;
