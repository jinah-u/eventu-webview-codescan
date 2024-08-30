import * as S from '../MemberClass.style';
import { PointProgressBar } from '../../../../components';
import { InformationOfMemberClass } from '../MemberClass';

interface CurrentMemberClassProps {
  information: InformationOfMemberClass;
}
const CurrentMemberClass = ({ information }: CurrentMemberClassProps) => {
  return (
    <S.CurrentMemberClassBox>
      <S.ContentFooter>등급이 오를수록 혜택이 풍성해져요!</S.ContentFooter>
      <S.BotBox>
        <S.TitleBox>
          <S.CurrentMemberClassTitle>현재 회원 등급</S.CurrentMemberClassTitle>
          <S.CurrentMemberClassLv>
            Lv.<span className={'number'}>{information.getCurrentClass().writeApplyMultiple}</span>
          </S.CurrentMemberClassLv>
        </S.TitleBox>
        <S.ProgressBox>
          <PointProgressBar
            currentPoint={information.getCurrentPoint()}
            nextLvPoint={information.getNextLvPoint()}
            prevLvPoint={information.getPrevLvPoint()}
          />
        </S.ProgressBox>
      </S.BotBox>
    </S.CurrentMemberClassBox>
  );
};
export default CurrentMemberClass;
