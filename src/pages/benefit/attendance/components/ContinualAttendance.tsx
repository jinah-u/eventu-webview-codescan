import { useEffect, useState } from 'react';
import * as S from '../attendance.style';
import { TakePointModalType } from 'hooks/useModal.hook';

interface ContinualAttendanceProps {
  handleModalOpen: (
    takePointModalType: TakePointModalType,
  ) => Promise<Message.MessageData<Modal.ModalData>>;
  attendanceCount?: number;
}
interface ContinualAttendance {
  label: string;
  icon: { complete: React.ReactNode; incomplete: React.ReactNode };
  completed: boolean;
  activate: boolean;
}
type ContinualAttendanceList = ContinualAttendance[];
const ContinualAttendance = ({
  attendanceCount = 0,
  handleModalOpen,
}: ContinualAttendanceProps) => {
  const [list, setList] = useState<ContinualAttendanceList>([
    {
      label: '3회 연속',
      icon: { complete: <S.Attendance3CompleteIcon />, incomplete: <S.Attendance3Icon /> },
      completed: false,
      activate: false,
    },
    {
      label: '5회 연속',
      icon: { complete: <S.Attendance5CompleteIcon />, incomplete: <S.Attendance5Icon /> },
      completed: false,
      activate: false,
    },
    {
      label: '7회 연속',
      icon: { complete: <S.Attendance7CompleteIcon />, incomplete: <S.Attendance7Icon /> },
      completed: false,
      activate: false,
    },
  ]);
  const handleContinualAttendanceClick = async (index: number) => {
    if (index === 0 && attendanceCount >= 3 && !list[0].completed) {
      await handleModalOpen('attendance3');
      setList(prev =>
        prev.map((item, index) =>
          index === 0 ? { ...item, completed: true, activate: false } : item,
        ),
      );
    } else if (index === 1 && attendanceCount >= 5 && !list[1].completed) {
      await handleModalOpen('attendance5');
      setList(prev =>
        prev.map((item, index) =>
          index === 1 ? { ...item, completed: true, activate: false } : item,
        ),
      );
    } else if (index === 2 && attendanceCount >= 7 && !list[2].completed) {
      await handleModalOpen('attendance7');
      setList(prev =>
        prev.map((item, index) =>
          index === 2 ? { ...item, completed: true, activate: false } : item,
        ),
      );
    }
  };
  useEffect(() => {
    if (attendanceCount >= 3 && !list[0].completed) {
      setList(prev =>
        prev.map((item, index) => (index === 0 ? { ...item, activate: true } : item)),
      );
    }
    if (attendanceCount >= 5 && !list[1].completed) {
      setList(prev =>
        prev.map((item, index) => (index === 1 ? { ...item, activate: true } : item)),
      );
    }
    if (attendanceCount >= 7 && !list[2].completed) {
      setList(prev =>
        prev.map((item, index) => (index === 2 ? { ...item, activate: true } : item)),
      );
    }
    console.log(list);
  }, [attendanceCount]);
  return (
    <S.ContinualAttendaceBox>
      {list.map((item, index) => (
        <S.IconBtn
          key={index}
          disabled={!item.activate}
          onClick={() => handleContinualAttendanceClick(index)}>
          <S.ContinualAttendaceIconBox activate={item.activate}>
            {item.completed ? item.icon.complete : item.icon.incomplete}
          </S.ContinualAttendaceIconBox>
          <S.ContinualAttendaceIconLabel>{item.label}</S.ContinualAttendaceIconLabel>
        </S.IconBtn>
      ))}
    </S.ContinualAttendaceBox>
  );
};
export default ContinualAttendance;
