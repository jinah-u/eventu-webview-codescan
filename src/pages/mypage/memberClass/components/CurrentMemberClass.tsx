import * as S from '../MemberClass.style';
import { PointProgressBar } from '../../../../components';
import { InformationOfMemberClass } from '../MemberClass';

interface CurrentMemberClassProps {
  information: InformationOfMemberClass;
}
const CurrentMemberClass = ({ information }: CurrentMemberClassProps) => {
  return (
    <S.CurrentMemberClassBox>
      <S.TitleBox>
        <S.CurrentMemberClassTitle>현재 회원 등급</S.CurrentMemberClassTitle>
        <S.CurrentMemberClassLv>
          Lv. <span className={'number'}>{information.getCurrentClass().writeApplyMultiple}</span>
        </S.CurrentMemberClassLv>
      </S.TitleBox>
      <PointProgressBar
        currentPoint={information.getCurrentPoint()}
        nextLvPoint={information.getNextLvPoint()}
        prevLvPoint={information.getPrevLvPoint()}
      />
    </S.CurrentMemberClassBox>
  );
};
export default CurrentMemberClass;
