import { useEffect, useState } from 'react';
import * as S from '../attendance.style';
import { TakePointModalType } from 'hooks/useModal.hook';
import attendance3 from 'assets/images/pages/benefit/attendance3.png';
import attendance5 from 'assets/images/pages/benefit/attendance5.png';
import attendance7 from 'assets/images/pages/benefit/attendance7.png';
import attendance3comp from 'assets/images/pages/benefit/attendance3comp.png';
import attendance5comp from 'assets/images/pages/benefit/attendance5comp.png';
import attendance7comp from 'assets/images/pages/benefit/attendance7comp.png';
import useAttendanceQuery from 'queries/useAttendanceQuery';
import { attendanceStore } from 'stores';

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
      icon: { complete: <S.Img src={attendance3comp} />, incomplete: <S.Img src={attendance3} /> },
      completed: false,
      activate: false,
    },
    {
      label: '5회 연속',
      icon: { complete: <S.Img src={attendance5comp} />, incomplete: <S.Img src={attendance5} /> },
      completed: false,
      activate: false,
    },
    {
      label: '7회 연속',
      icon: { complete: <S.Img src={attendance7comp} />, incomplete: <S.Img src={attendance7} /> },
      completed: false,
      activate: false,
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
        <S.IconBtn
          key={index}
          disabled={!item.activate}
          onClick={() => handleContinualAttendanceClick(index)}>
          <S.ContinualAttendanceIconBox activate={item.activate}>
            {item.completed ? item.icon.complete : item.icon.incomplete}
          </S.ContinualAttendanceIconBox>
          <S.ContinualAttendanceIconLabel>{item.label}</S.ContinualAttendanceIconLabel>
        </S.IconBtn>
      ))}
    </S.ContinualAttendanceBox>
  );
};
export default ContinualAttendance;
