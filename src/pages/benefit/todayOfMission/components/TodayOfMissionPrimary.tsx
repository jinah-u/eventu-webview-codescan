import * as C from 'pages/benefit/benefit.style';
import * as S from '../todayOfMission.style';
import { EventUBtn } from 'components';
import calendar from 'assets/images/pages/benefit/today_of_mission_calender.png';

interface TodayOfMissionPrimaryProps {
  disabled: boolean;
  completed: boolean;
  handleOnClick: () => void;
}
const TodayOfMissionPrimary = ({
  disabled,
  completed,
  handleOnClick,
}: TodayOfMissionPrimaryProps) => {
  return (
    <C.Container>
      <C.HeadBox>
        <S.HeadTitle>
          오늘의 미션 완료시 <span className="brand50">50p</span> 적립!
        </S.HeadTitle>
      </C.HeadBox>
      <C.PrimaryInteractionContainer>
        <S.ItemImg src={calendar} />
        <EventUBtn
          buttontype="primaryFilled"
          fullWidth
          disabled={disabled || completed}
          onClick={handleOnClick}>
          오늘의 미션 완료하기
          {completed && <S.CheckIcon />}
        </EventUBtn>
      </C.PrimaryInteractionContainer>
    </C.Container>
  );
};
export default TodayOfMissionPrimary;
