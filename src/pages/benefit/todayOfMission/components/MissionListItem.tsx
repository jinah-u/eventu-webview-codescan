import { Container } from 'pages/benefit/benefit.style';
import * as S from '../todayOfMission.style';

export interface MissionListItemProps {
  icon: React.ReactNode;
  description: { top: string; bottom: string };
  completed: boolean;
  handleOnClick?: () => void;
}
const MissionListItem = ({ icon, description, completed, handleOnClick }: MissionListItemProps) => {
  return (
    <Container>
      <S.MissionBtn disabled={completed} onClick={handleOnClick}>
        {icon}
        <S.MissionBtnLabelBox>
          <S.LabelTop>{description.top}</S.LabelTop>
          <S.LabelBottom>{description.bottom}</S.LabelBottom>
        </S.MissionBtnLabelBox>
        <S.StatusText completed={completed}>{!completed ? '적립받기' : '적립완료'}</S.StatusText>
      </S.MissionBtn>
    </Container>
  );
};
export default MissionListItem;
