import * as S from './MemberClass.style';
import { useEffect, useState } from 'react';
import CurrentMemberClass from './components/CurrentMemberClass';
import BenefitOfMemberClass from './components/BenefitOfMemberClass';
import usePointQuery from 'queries/usePointQuery';
import { Divider, Stack } from '@mui/material';
import { PostMessageService } from 'services';
import { usePostMessage } from 'hooks';
import React from 'react';

export interface MemberClassType {
  memberClassId: number;
  memberClassCode: number;
  minRequirementPoint: number;
  writeApplyMultiple: number;
  registerDtm: string;
  memberId: number;
}
export interface InformationOfMemberClassState {
  accumulatedPoint: number;
  memberClasses: MemberClassType[];
}

interface InformationOfMemberClassInterface extends InformationOfMemberClassState {
  getCurrentClass(): MemberClassType;
  getCurrentPoint(): number;
  getNextLvPoint(): number;
  getPrevLvPoint(): number;
  getBenefitMemberClasses(): MemberClassType[];
}
export class InformationOfMemberClass implements InformationOfMemberClassInterface {
  accumulatedPoint: number;
  memberClasses: MemberClassType[];

  constructor(havePoint: number, memberClasses: MemberClassType[]) {
    this.accumulatedPoint = havePoint;
    this.memberClasses = memberClasses;
  }
  getCurrentClass(): MemberClassType {
    let currentClass: MemberClassType = {
      memberClassId: 0,
      memberClassCode: 0,
      minRequirementPoint: 0,
      writeApplyMultiple: 0,
      registerDtm: '',
      memberId: 0,
    };
    this.memberClasses.forEach(memberClass =>
      this.accumulatedPoint >= memberClass.minRequirementPoint
        ? (currentClass = memberClass)
        : null,
    );
    return currentClass;
  }
  getCurrentPoint(): number {
    return this.accumulatedPoint;
  }
  getNextLvPoint(): number {
    const curIdx = this.memberClasses.findIndex(
      memberClass => memberClass === this.getCurrentClass(),
    );
    return this.memberClasses[curIdx + 1].minRequirementPoint;
  }
  getPrevLvPoint(): number {
    return this.getCurrentClass().minRequirementPoint;
  }
  getBenefitMemberClasses(): MemberClassType[] {
    return this.memberClasses;
  }
}

const MemberClass = () => {
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  const { useGetInformationOfMemberClass } = usePointQuery();
  const [information, setInformation] = useState<InformationOfMemberClass>(
    new InformationOfMemberClass(0, [
      {
        memberClassId: 1,
        memberClassCode: 1,
        minRequirementPoint: 0,
        writeApplyMultiple: 1.0,
        registerDtm: '2021-01-01',
        memberId: 1,
      },
      {
        memberClassId: 2,
        memberClassCode: 2,
        minRequirementPoint: 5000,
        writeApplyMultiple: 1.1,
        registerDtm: '2021-01-01',
        memberId: 1,
      },
      {
        memberClassId: 3,
        memberClassCode: 3,
        minRequirementPoint: 20000,
        writeApplyMultiple: 1.2,
        registerDtm: '2021-01-01',
        memberId: 1,
      },
      {
        memberClassId: 4,
        memberClassCode: 4,
        minRequirementPoint: 50000,
        writeApplyMultiple: 1.3,
        registerDtm: '2021-01-01',
        memberId: 1,
      },
      {
        memberClassId: 5,
        memberClassCode: 5,
        minRequirementPoint: 100000,
        writeApplyMultiple: 1.4,
        registerDtm: '2021-01-01',
        memberId: 1,
      },
      {
        memberClassId: 6,
        memberClassCode: 6,
        minRequirementPoint: 300000,
        writeApplyMultiple: 1.5,
        registerDtm: '2021-01-01',
        memberId: 1,
      },
      {
        memberClassId: 7,
        memberClassCode: 7,
        minRequirementPoint: 500000,
        writeApplyMultiple: 1.6,
        registerDtm: '2021-01-01',
        memberId: 1,
      },
      {
        memberClassId: 8,
        memberClassCode: 8,
        minRequirementPoint: 1000000,
        writeApplyMultiple: 1.8,
        registerDtm: '2021-01-01',
        memberId: 1,
      },
      {
        memberClassId: 9,
        memberClassCode: 9,
        minRequirementPoint: 2500000,
        writeApplyMultiple: 2.0,
        registerDtm: '2021-01-01',
        memberId: 1,
      },
      {
        memberClassId: 10,
        memberClassCode: 10,
        minRequirementPoint: 999999999,
        writeApplyMultiple: 2.0,
        registerDtm: '2021-01-01',
        memberId: 1,
      },
    ]),
  );
  const { data, isSuccess } = useGetInformationOfMemberClass();
  useEffect(() => {
    if (data && data.code === '000000') {
      setInformation(
        new InformationOfMemberClass(data.result.accumulatedPoint, data.result.memberClasses),
      );
    }
  }, [data, isSuccess]);

  //firebase analytics 회원등급 페이지 도달시
  useEffect(() => {
    if (data?.result) {
      logAnalyticsEvent({
        eventName: 'my_view_grade',
        params: { achieved_grade: `LV.${data?.result?.memberClasses?.[0]?.memberClassCode}` },
      });
    }
  }, [data?.result]);

  return (
    <S.Container>
      {information && (
        <Stack divider={<Divider style={{ margin: 0 }} />}>
          <CurrentMemberClass information={information} />
          <BenefitOfMemberClass informationOfMemberClass={information} />
        </Stack>
      )}
    </S.Container>
  );
};
export default MemberClass;
