import { EventUTypography } from 'components';
import * as S from './notification.styled';
import { ReactComponent as EmptyIcon } from 'assets/images/empty/empty_bell.svg';
const EmptyContent = () => {
  return (
    <S.EmptyContents>
      <EmptyIcon />
      <EventUTypography colorKey="black90" typographyKey="body1">
        아직 도착한 알림이 없어요
      </EventUTypography>
      <EventUTypography colorKey="black50" typographyKey="body1">
        관심 경품 설정을 하면 이벤트 소식을 알려드려요
      </EventUTypography>
    </S.EmptyContents>
  );
};
export default EmptyContent;
