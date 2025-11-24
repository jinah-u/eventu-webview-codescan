import { EventUTypography } from 'components';
import * as S from './notification.styled';
import emptyBell from 'assets/images/empty/empty_bell.png';

const EmptyContent = () => {
  return (
    <S.EmptyContents>
      <img src={emptyBell} style={{ width: 54, height: 54 }} alt="emptyContents" />
      <EventUTypography colorKey="black90" typographyKey="body1">
        도착한 알림이 없어요
      </EventUTypography>
    </S.EmptyContents>
  );
};
export default EmptyContent;
