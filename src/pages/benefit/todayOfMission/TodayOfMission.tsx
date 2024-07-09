import { Divider, Stack } from '@mui/material';
import { ItemImg } from './todayOfMission.style';
import TodayOfMissionPrimary from './components/TodayOfMissionPrimary';
import MissionListItem, { MissionListItemProps } from './components/MissionListItem';
import { useState } from 'react';
import { useModal } from 'hooks';
import { PostMessageService } from 'services';
import attendance from 'assets/images/pages/benefit/item_attendance.png';
import eventApply from 'assets/images/pages/benefit/item_event_apply.png';
import feed from 'assets/images/pages/benefit/item_feed.png';

type MissionList = MissionListItemProps[];
const TodayOfMission = () => {
  const service = new PostMessageService();
  const { openTakePoint } = useModal(service);
  const [allMissionCompletedBenefit, setAllMissionCompletedBenefit] = useState<boolean>(false);
  const [list, setList] = useState<MissionList>([
    {
      icon: <ItemImg src={attendance} />,
      description: { top: '오늘도 이벤트U 출석!', bottom: '출석하기' },
      completed: false,
    },
    {
      icon: <ItemImg src={eventApply} />,
      description: { top: '경품이 쏟아진다!', bottom: '이벤트 참여하기' },
      completed: false,
    },
    {
      icon: <ItemImg src={feed} />,
      description: { top: '새로운 이벤트 발견!', bottom: '피드 구경하기' },
      completed: false,
    },
  ]);
  const isAllCompleted = !list.every(mission => mission.completed);
  const handleComplete = async (index: number) => {
    await openTakePoint('eachMission');
    setList(prevList => {
      const newList = [...prevList];
      newList[index].completed = true;
      return newList;
    });
  };
  const handleCompleteAll = async () => {
    await openTakePoint('missionAllComplete');
    setAllMissionCompletedBenefit(true);
  };
  return (
    <Stack divider={<Divider style={{ margin: 0 }} />}>
      <TodayOfMissionPrimary
        disabled={isAllCompleted}
        completed={allMissionCompletedBenefit}
        handleOnClick={handleCompleteAll}
      />
      {list.map((mission, index) => (
        <MissionListItem {...mission} handleOnClick={() => handleComplete(index)} key={index} />
      ))}
    </Stack>
  );
};
export default TodayOfMission;
