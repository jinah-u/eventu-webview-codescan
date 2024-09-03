import { Container } from 'pages/benefit/benefit.style';
import * as S from '../todayOfMission.style';
import { ReactNode } from 'react';

export interface MissionListItemProps {
  icon: ReactNode;
  description: { top: string; bottom: string };
  rewardReceived: boolean;
  completed: boolean;
  handleOnClick?: () => void;
  isPending: boolean;
}
const MissionListItem = ({
  icon,
  description,
  rewardReceived,
  handleOnClick,
  isPending,
}: MissionListItemProps) => {
  return (
    <Container>
      <S.MissionBtn disabled={rewardReceived || isPending} onClick={handleOnClick}>
        {icon}
        <S.MissionBtnLabelBox>
          <S.LabelTop>{description.top}</S.LabelTop>
          <S.LabelBottom>{description.bottom}</S.LabelBottom>
        </S.MissionBtnLabelBox>
        <S.StatusText completed={rewardReceived}>
          {!rewardReceived ? '적립받기' : '적립완료'}
        </S.StatusText>
      </S.MissionBtn>
    </Container>
  );
};
export default MissionListItem;
