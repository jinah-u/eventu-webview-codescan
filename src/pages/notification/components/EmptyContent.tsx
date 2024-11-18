import { EventUTypography } from 'components';
import * as S from './notification.styled';
import emptyBell from 'assets/images/empty/empty_bell.png';
import { Push } from 'types';
interface EmptyContentProps {
  activeTab: Push.NotificationClassification;
}
const EmptyContent = ({ activeTab }: EmptyContentProps) => {
  return (
    <S.EmptyContents>
      <img src={emptyBell} style={{ width: 54, height: 54 }} alt="emptyContents" />
      <EventUTypography colorKey="black90" typographyKey="body1">
        아직 도착한 알림이 없어요
      </EventUTypography>
      <EventUTypography colorKey="black50" typographyKey="body1">
        {activeTab === 'interest' ? '관심 경품 설정을 하면 ' : '매일 알찬 '}이벤트 소식을 알려드려요
      </EventUTypography>
    </S.EmptyContents>
  );
};
export default EmptyContent;
