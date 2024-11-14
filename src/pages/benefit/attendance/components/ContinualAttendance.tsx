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
import { Message, Modal } from 'types';
import usePointQuery from '../../../../queries/usePointQuery';

const AttendancePointWrapper = styled('div')(({ theme }) => ({
  ...theme.typography.body3,
  flexGrow: 1,
  aspectRatio: 1,
  color: theme.palette.black90.main,
  display: 'grid',
}));

const AttendancePointBox = styled('div')<{ img: React.ReactNode; active?: boolean }>(
  ({ theme, img, active }) => ({
    width: 100,
    height: 100,
    aspectRatio: 1,
    paddingBottom: `calc(100% - 26px)`,
    border: `${active ? theme.palette.brand50.main : theme.palette.black8.main} 1px solid`,
    borderRadius: 25,
    background: active
      ? `center /cover no-repeat url(${img}) ${theme.palette.brand5.main}`
      : `center /cover no-repeat url(${img})`,
  }),
);

const AttendancePointCompleteBox = styled(AttendancePointBox)({});

const Box = styled('div')({
  width: 100,
  height: 100,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
});
const PointOutline = styled('div')({
  width: 74,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: 30,
  transform: 'rotate(-30deg)',
  outline: '1.5px solid white',
  padding: '0 12px',
  borderRadius: 40,
  boxShadow: '0 0 4px 0 rgba(0,0,0,0.5)',
});
const PointTxt = styled('div')(({ theme }) => ({
  ...theme.typography.body3M,
  color: theme.palette.white.main,
}));
const AttendancePointBoxComplete = ({ point }: { point: number }) => {
  return (
    <Box>
      <PointOutline>
        <PointTxt>{point}P 적립</PointTxt>
      </PointOutline>
    </Box>
  );
};

const AttendancePointBoxCnt = styled('div')<{ active?: boolean }>(({ theme, active }) => ({
  ...theme.typography.body2M,
  display: 'flex',
  height: 26,
  flexDirection: 'column',
  justifyContent: 'center',
  flexShrink: 0,
  color: active ? theme.palette.white.main : theme.palette.black70.main,
  textAlign: 'center',
  backgroundColor: active ? theme.palette.brand50.main : theme.palette.black8.main,
  borderRadius: '20px 20px 0 0',
}));
const AttendancePointDesc = styled('div')(({ theme }) => ({
  ...theme.typography.body3,
  display: 'flex',
  flexDirection: 'row',
  alignContent: 'center',
  justifyContent: 'center',
  color: theme.palette.black90.main,
  paddingTop: 8,
  width: 100,
}));

interface ContinualAttendanceProps {
  handleModalOpen: (
    takePointModalType: TakePointModalType,
    point: number,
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
  const { useGetPointTypes } = usePointQuery();
  const { data: pointTypeData, isSuccess: pointTypeIsSuccess } = useGetPointTypes();
  const { useRequestConsecutiveReward } = useAttendanceQuery();
  const { mutateAsync, isPending } = useRequestConsecutiveReward();
  const [list, setList] = useState<ContinualAttendanceList>([
    {
      label: '3회 연속',
      icon: { complete: attendance3comp, incomplete: attendance3 },
      completed: false,
      activate: false,
      point: 5,
    },
    {
      label: '5회 연속',
      icon: { complete: attendance5comp, incomplete: attendance5 },
      completed: false,
      activate: false,
      point: 10,
    },
    {
      label: '7회 연속',
      icon: { complete: attendance7comp, incomplete: attendance7 },
      completed: false,
      activate: false,
      point: 20,
    },
  ]);
  const handleContinualAttendanceClick = async (index: number) => {
    if (isPending) return;
    let pointTypeCode = 6;
    if (index === 0 && attendanceCount >= 3 && !list[0].completed) {
      const { code, result } = await mutateAsync({ pointTypeCode: pointTypeCode + index });
      if (code === '000000') {
        setAttendance(result);
        await handleModalOpen('attendance3', result.history[0].point ?? 5);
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
        await handleModalOpen('attendance5', result.history[0].point ?? 10);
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
        await handleModalOpen('attendance7', result.history[0].point ?? 20);
        setList(prev =>
          prev.map((item, index) =>
            index === 2 ? { ...item, completed: true, activate: false } : item,
          ),
        );
      }
    }
  };
  useEffect(() => {
    if (pointTypeIsSuccess && pointTypeData.result) {
      setList(prev =>
        prev.map((value, index) => ({
          ...value,
          point: pointTypeData.result.find(value => value.pointTypeCode === index + 6).point ?? 0,
        })),
      );
    }
  }, [pointTypeData, pointTypeIsSuccess]);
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
        <AttendancePointWrapper
          key={item.label}
          onClick={() => handleContinualAttendanceClick(index)}>
          {item.completed ? (
            <AttendancePointCompleteBox img={item.icon.complete}>
              <AttendancePointBoxComplete point={item.point} />
            </AttendancePointCompleteBox>
          ) : (
            <AttendancePointBox
              active={item.activate && pointTypeIsSuccess}
              img={item.icon.incomplete}>
              <AttendancePointBoxCnt active={item.activate}>{item.point}p</AttendancePointBoxCnt>
            </AttendancePointBox>
          )}
          <AttendancePointDesc>
            {item.label} {item.completed && <CheckIcon />}
          </AttendancePointDesc>
        </AttendancePointWrapper>
      ))}
    </S.ContinualAttendanceBox>
  );
};
export default ContinualAttendance;
