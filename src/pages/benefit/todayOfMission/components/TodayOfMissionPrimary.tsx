import * as C from 'pages/benefit/benefit.style';
import * as S from '../todayOfMission.style';
import { EventUBtn } from 'components';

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
  const btnTxt = ({ disabled, completed }: { disabled: boolean; completed: boolean }) => {
    if (completed) {
      return '내일 다시 만나요';
    } else {
      if (disabled) {
        return '완료 보상받기';
      } else {
        return '완료 보상받기';
      }
    }
  };
  return (
    <C.PrimaryContainer>
      <C.HeadBox>
        <S.HeadTitle>
          오늘의 미션 완료시 <span className="brand50">35p</span> 적립!
        </S.HeadTitle>
      </C.HeadBox>
      <C.PrimaryInteractionContainer>
        <EventUBtn
          buttontype="primaryFilled"
          fullWidth
          disabled={disabled || completed}
          onClick={handleOnClick}>
          {btnTxt({ disabled: disabled || completed, completed })}
        </EventUBtn>
      </C.PrimaryInteractionContainer>
    </C.PrimaryContainer>
  );
};
export default TodayOfMissionPrimary;
