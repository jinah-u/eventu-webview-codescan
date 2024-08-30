import * as S from '../MemberClass.style';
import { PointProgressBar } from '../../../../components';
import { InformationOfMemberClass } from '../MemberClass';
import lv1 from 'assets/images/pages/mypage/memberClass/upper/LV1.png';
import lv2 from 'assets/images/pages/mypage/memberClass/upper/LV2.png';
import lv3 from 'assets/images/pages/mypage/memberClass/upper/LV3.png';
import lv4 from 'assets/images/pages/mypage/memberClass/upper/LV4.png';
import lv5 from 'assets/images/pages/mypage/memberClass/upper/LV5.png';
import lv6 from 'assets/images/pages/mypage/memberClass/upper/LV6.png';
import lv7 from 'assets/images/pages/mypage/memberClass/upper/LV7.png';
import lv8 from 'assets/images/pages/mypage/memberClass/upper/LV8.png';
import lv9 from 'assets/images/pages/mypage/memberClass/upper/LV9.png';

interface CurrentMemberClassProps {
  information: InformationOfMemberClass;
}
const CurrentMemberClass = ({ information }: CurrentMemberClassProps) => {
  const levelImg = [lv1, lv2, lv3, lv4, lv5, lv6, lv7, lv8, lv9];
  return (
    <S.CurrentMemberClassBox>
      <S.ContentFooter>등급이 오를수록 혜택이 풍성해져요!</S.ContentFooter>
      <S.UpperImgBox>
        <S.LevelImg src={levelImg[information.getCurrentClass().memberClassCode - 1]} />
      </S.UpperImgBox>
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
