import * as C from 'pages/benefit/benefit.style';
import * as S from '../todayOfMission.style';
import { EventUBtn } from 'components';

interface TodayOfMissionPrimaryProps {
  completed: boolean;
  rewarded: boolean;
  isPending: boolean;
  onClickReward: () => void;
  onClickReward2X: () => void;
}
const TodayOfMissionPrimary = ({
  completed,
  rewarded,
  onClickReward,
  onClickReward2X,
}: TodayOfMissionPrimaryProps) => {
  return (
    <C.PrimaryContainer>
      <C.HeadBox>
        <S.HeadTitle>
          미션 완료시 <S.HeadTitleHighlight>최대 60P</S.HeadTitleHighlight> 적립!
        </S.HeadTitle>
      </C.HeadBox>
      <C.HorizontalContainer>
        {!rewarded && (
          <>
            <EventUBtn
              buttontype="primaryFilled2"
              fullWidth
              disabled={!completed}
              onClick={onClickReward}>
              완료 보상받기
            </EventUBtn>
            <EventUBtn
              buttontype="primaryFilled"
              fullWidth
              disabled={!completed}
              onClick={onClickReward2X}
              style={{ gap: 4 }}>
              <S.BtnInnerTxt disabled={!completed}>AD</S.BtnInnerTxt>보상 2배 받기
            </EventUBtn>
          </>
        )}
        {rewarded && (
          <EventUBtn
            buttontype="primaryFilled"
            style={{ display: 'block', width: '100%', margin: '0 10px' }}
            disabled>
            내일 다시 만나요
          </EventUBtn>
        )}
      </C.HorizontalContainer>
    </C.PrimaryContainer>
  );
};
export default TodayOfMissionPrimary;
