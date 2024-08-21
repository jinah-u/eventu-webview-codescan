import * as S from '../MemberClass.style';
import { InformationOfMemberClass, MemberClassType } from '../MemberClass';
import { Divider, Stack } from '@mui/material';
import { Dispatch, ReactNode, SetStateAction, useEffect, useState } from 'react';
import { ReactComponent as PointIcon } from 'assets/icons/icon_point_black.svg';
import { ReactComponent as MultipleIcon } from 'assets/images/pages/mypage/memberClass/ico_close.svg';
import lv1 from 'assets/images/pages/mypage/memberClass/LV1.png';
import lv2 from 'assets/images/pages/mypage/memberClass/LV2.png';
import lv3 from 'assets/images/pages/mypage/memberClass/LV3.png';
import lv4 from 'assets/images/pages/mypage/memberClass/LV4.png';
import lv5 from 'assets/images/pages/mypage/memberClass/LV5.png';
import lv6 from 'assets/images/pages/mypage/memberClass/LV6.png';
import lv7 from 'assets/images/pages/mypage/memberClass/LV7.png';
import lv8 from 'assets/images/pages/mypage/memberClass/LV8.png';
import lv9 from 'assets/images/pages/mypage/memberClass/LV9.png';

interface BenefitOfMemberClassProps {
  informationOfMemberClass: InformationOfMemberClass;
}
interface ClassGridProps extends BenefitOfMemberClassProps {
  active: number;
  setActive: Dispatch<SetStateAction<number>>;
}
interface ClassGridItemProps extends MemberClassType {
  index: number;
  setActive: Dispatch<SetStateAction<number>>;
  current: boolean;
  active: boolean;
  img?: ReactNode;
}
const ClassGridItem = ({
  index,
  img,
  memberClassCode,
  setActive,
  current,
  active,
}: ClassGridItemProps) => {
  const handleItemClick = () => {
    setActive(index);
  };
  return (
    <S.ClassGridItemBox active={active} current={current} onClick={handleItemClick}>
      <S.ClassGridItemImg src={img ?? lv1} alt={`${memberClassCode}등급`} />
      <S.ClassGridItemLv active={active} current={current}>
        Lv. <span className={'number'}>{memberClassCode}</span>
      </S.ClassGridItemLv>
    </S.ClassGridItemBox>
  );
};
const ClassGrid = ({ active, setActive, informationOfMemberClass }: ClassGridProps) => {
  const imgsUrl: string[] = [lv1, lv2, lv3, lv4, lv5, lv6, lv7, lv8, lv9];
  return (
    <S.ClassGrid>
      {informationOfMemberClass.getBenefitMemberClasses().map((memberClass, index) => (
        <ClassGridItem
          key={index}
          index={index}
          img={imgsUrl[index]}
          setActive={setActive}
          current={
            informationOfMemberClass.getCurrentClass().memberClassCode ===
            memberClass.memberClassCode
          }
          active={active === index}
          {...memberClass}
        />
      ))}
    </S.ClassGrid>
  );
};
const BenefitOfMemberClass = ({ informationOfMemberClass }: BenefitOfMemberClassProps) => {
  const [active, setActive] = useState<number>(0);
  useEffect(() => {
    setActive(
      informationOfMemberClass
        .getBenefitMemberClasses()
        .findIndex(
          memberClass =>
            informationOfMemberClass.getCurrentClass().memberClassCode ===
            memberClass.memberClassCode,
        ),
    );
  }, []);
  return (
    <S.BenefitOfMemberClassContainer>
      <S.BenefitOfMemberClassBox>
        <Stack divider={<Divider style={{ margin: '12px 0' }} />}>
          {' '}
          {/*FIXME :: css*/}
          <S.BenefitOfMemberClassTitle>적용혜택</S.BenefitOfMemberClassTitle>
          <S.ContentsBox>
            <S.ContentTitle>
              <PointIcon />
              이벤트 글쓰기 포인트 적립
              <MultipleIcon />
              <span className={'multiple'}>
                {informationOfMemberClass.getBenefitMemberClasses()[active].writeApplyMultiple}
              </span>
            </S.ContentTitle>
            <ClassGrid
              active={active}
              setActive={setActive}
              informationOfMemberClass={informationOfMemberClass}
            />
            <S.ContentFooter>
              <span className={'main-color'}>등급</span>이 오를수록
              <span className={'main-color'}> 혜택</span>이 풍성해져요!
            </S.ContentFooter>
          </S.ContentsBox>
        </Stack>
      </S.BenefitOfMemberClassBox>
    </S.BenefitOfMemberClassContainer>
  );
};
export default BenefitOfMemberClass;
