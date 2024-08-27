import { useEffect, useState } from 'react';
import * as S from '../attendance.style';
import { TakePointModalType } from 'hooks/useModal.hook';
import attendance3 from 'assets/images/pages/benefit/attendance3.png';
import attendance5 from 'assets/images/pages/benefit/attendance5.png';
import attendance7 from 'assets/images/pages/benefit/attendance7.png';
import attendance3comp from 'assets/images/pages/benefit/attendance3comp.png';
import attendance5comp from 'assets/images/pages/benefit/attendance5comp.png';
import attendance7comp from 'assets/images/pages/benefit/attendance7comp.png';
import { ReactComponent as CheckIcon } from 'assets/icons/ico_point_attendance.check.svg';
import useAttendanceQuery from 'queries/useAttendanceQuery';
import { attendanceStore } from 'stores';
import { styled } from '@mui/material';
import { eventUColor } from 'constants/colors';

const AttendancePointWrapper = styled('div')`
  flex-grow: 1;
  aspect-ratio: 1 / 1;
  color: ${eventUColor.black90};
  text-align: center;
  font-family: 'Noto Sans KR';
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 18px;
`;

const AttendancePointBox = styled('div')(
  ({ img }: { img: React.ReactNode }) =>
    `
    /*width: 98px;
    height: 98px;*/
    padding-bottom: calc(100% - 26px); 
    background: center / cover no-repeat url(${img});
    border: red 1px solid;
    background-color: ${eventUColor.black2};
    border-radius: 20px;
    border: 1px solid ${eventUColor.black8};
  `,
);

const AttendancePointBoxEmpty = styled('div')`
  height: 26px;
`;

const AttendancePointBoxCnt = styled('div')`
  display: flex;
  height: 26px;
  flex-direction: column;
  justify-content: center;
  flex-shrink: 0;
  color: ${eventUColor.black70};
  text-align: center;
  font-family: 'Noto Sans KR';
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 24px;
  background: ${eventUColor.black8};
  border-top-left-radius: 20px;
  border-top-right-radius: 20px;
`;

const AttendancePointDesc = styled('div')`
  display: flex;
  flex-direction: row;
  align-content: center;
  justify-content: center;
  align-items: center;
  color: ${eventUColor.black90};
  text-align: center;
  font-family: 'Noto Sans KR';
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 18px;
  padding-top: 8px;
`;

interface ContinualAttendanceProps {
  handleModalOpen: (
    takePointModalType: TakePointModalType,
  ) => Promise<Message.MessageData<Modal.ModalData>>;
}
interface ContinualAttendanceType {
  label: string;
  icon: { complete: React.ReactNode; incomplete: React.ReactNode };
  completed: boolean;
  activate: boolean;
  point: number;
}

type ContinualAttendanceList = ContinualAttendanceType[];
const ContinualAttendance = ({ handleModalOpen }: ContinualAttendanceProps) => {
  const {
    informationOfAttendance: { attendanceCount, attendance3Days, attendance5Days, attendance7Days },
    setAttendance,
  } = attendanceStore(state => state);
  const { useRequestConsecutiveReward } = useAttendanceQuery();
  const { mutateAsync } = useRequestConsecutiveReward();
  const [list, setList] = useState<ContinualAttendanceList>([
    {
      label: '3회 연속',
      icon: { complete: attendance3comp, incomplete: attendance3 },
      completed: false,
      activate: false,
      point: 20,
    },
    {
      label: '5회 연속',
      icon: { complete: attendance5comp, incomplete: attendance5 },
      completed: false,
      activate: false,
      point: 50,
    },
    {
      label: '7회 연속',
      icon: { complete: attendance7comp, incomplete: attendance7 },
      completed: false,
      activate: false,
      point: 100,
    },
  ]);
  const handleContinualAttendanceClick = async (index: number) => {
    let pointTypeCode = 6;
    if (index === 0 && attendanceCount >= 3 && !list[0].completed) {
      const { code, result } = await mutateAsync({ pointTypeCode: pointTypeCode + index });
      if (code === '000000') {
        setAttendance(result);
        await handleModalOpen('attendance3');
        setList(prev =>
          prev.map((item, index) =>
            index === 0 ? { ...item, completed: true, activate: false } : item,
          ),
        );
      }
    } else if (index === 1 && attendanceCount >= 5 && !list[1].completed) {
      const { code, result } = await mutateAsync({ pointTypeCode: pointTypeCode + index });
      if (code === '000000') {
        setAttendance(result);
        await handleModalOpen('attendance5');
        setList(prev =>
          prev.map((item, index) =>
            index === 1 ? { ...item, completed: true, activate: false } : item,
          ),
        );
      }
    } else if (index === 2 && attendanceCount >= 7 && !list[2].completed) {
      const { code, result } = await mutateAsync({ pointTypeCode: pointTypeCode + index });
      if (code === '000000') {
        setAttendance(result);
        await handleModalOpen('attendance7');
        setList(prev =>
          prev.map((item, index) =>
            index === 2 ? { ...item, completed: true, activate: false } : item,
          ),
        );
      }
    }
  };
  useEffect(() => {
    setList(prev =>
      prev.map((value, index) => ({
        ...value,
        activate:
          index === 0 && attendanceCount >= 3 && !attendance3Days
            ? true
            : index === 1 && attendanceCount >= 5 && !attendance5Days
              ? true
              : index === 2 && attendanceCount >= 7 && !attendance7Days,
        completed: index === 0 ? attendance3Days : index === 1 ? attendance5Days : attendance7Days,
      })),
    );
  }, [attendanceCount, attendance3Days, attendance5Days, attendance7Days]);
  return (
    <S.ContinualAttendanceBox>
      {list.map((item, index) => (
        <AttendancePointWrapper>
          {item.completed ? (
            <AttendancePointBox img={item.icon.complete}>
              <AttendancePointBoxEmpty />
            </AttendancePointBox>
          ) : (
            <AttendancePointBox img={item.icon.incomplete}>
              <AttendancePointBoxCnt>{item.point}p</AttendancePointBoxCnt>
            </AttendancePointBox>
          )}
          <AttendancePointDesc>
            {item.label} {item.completed && <CheckIcon />}
          </AttendancePointDesc>
        </AttendancePointWrapper>
      ))}

      {/*<S.IconBtn
          key={index}
          disabled={!item.activate}
          onClick={() => handleContinualAttendanceClick(index)}>
          <S.ContinualAttendanceIconBox activate={item.activate}>
            {item.completed ? item.icon.complete : item.icon.incomplete}
          </S.ContinualAttendanceIconBox>
          <S.ContinualAttendanceIconLabel>{item.label}</S.ContinualAttendanceIconLabel>
        </S.IconBtn>*/}
    </S.ContinualAttendanceBox>
  );
};
export default ContinualAttendance;
