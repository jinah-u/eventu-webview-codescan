import { Stack } from '@mui/material';
import { ItemImg } from './todayOfMission.style';
import TodayOfMissionPrimary from './components/TodayOfMissionPrimary';
import MissionListItem, { MissionListItemProps } from './components/MissionListItem';
import { useEffect, useState } from 'react';
import { useModal, usePostMessage } from 'hooks';
import { PostMessageService } from 'services';
import attendance from 'assets/images/pages/benefit/item_attendance.png';
import eventApply from 'assets/images/pages/benefit/item_event_apply.png';
import feed from 'assets/images/pages/benefit/item_feed.png';
import { missionStore } from 'stores';
import useMissionQuery from 'queries/useMissionQuery';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import dayjs from 'dayjs';
import { Message } from '../../../types';

type MissionList = Omit<MissionListItemProps, 'isPending'>[];
const TodayOfMission = () => {
  const service = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(service);

  const { useGetInformationOfMission, useRequestMissionReward } = useMissionQuery();
  const { informationOfMission, setInformationOfMission } = missionStore(state => state);
  const { openTakePoint } = useModal(service);
  const [list, setList] = useState<MissionList>([
    {
      icon: <ItemImg src={attendance} />,
      description: { top: '오늘도 이벤트U 출석!', bottom: '출석하기' },
      rewardReceived: false,
      completed: false,
    },
    {
      icon: <ItemImg src={eventApply} />,
      description: { top: '경품이 쏟아진다!', bottom: '이벤트 참여하기' },
      rewardReceived: false,
      completed: false,
    },
    {
      icon: <ItemImg src={feed} />,
      description: { top: '새로운 이벤트 발견!', bottom: '피드 구경하기' },
      rewardReceived: false,
      completed: false,
    },
  ]);
  const {
    data,
    isPending: isInfoPending,
    isSuccess: isGetInfoSuccess,
  } = useGetInformationOfMission(dayjs().unix());
  const { mutateAsync, isPending } = useRequestMissionReward();
  useEffect(() => {
    if (data && isGetInfoSuccess) {
      setInformationOfMission(data.result);
    }
  }, [data, setInformationOfMission]);
  useEffect(() => {
    setList(prev =>
      prev.map((item, index) => {
        return {
          ...item,
          rewardReceived:
            index === 0
              ? informationOfMission.attendance.rewardReceived
              : index === 1
                ? informationOfMission.event.rewardReceived
                : index === 2
                  ? informationOfMission.feed.rewardReceived
                  : false,
          completed:
            index === 0
              ? informationOfMission.attendance.completed
              : index === 1
                ? informationOfMission.event.completed
                : index === 2
                  ? informationOfMission.feed.completed
                  : false,
        };
      }),
    );
  }, [informationOfMission]);

  //firebase analytics 오늘의 미션 페이지 도달시
  useEffect(() => {
    logAnalyticsEvent({ eventName: 'dailyMission_view_list' });
  }, []);

  const navigate = useCustomNavigate();
  const handleComplete = async (index: number) => {
    if (isInfoPending || isPending) {
      return;
    }
    let pointTypeCode = 9;
    if (!list[index].completed) {
      console.log('이동');
      switch (index) {
        case 0:
          //firebase analytics 오늘의 미션에서 [출석하기] 버튼 클릭시
          logAnalyticsEvent({ eventName: 'dailyMission_click_attend' });
          navigate('/benefit/attendance');
          break;
        case 1:
          //firebase analytics 오늘의 미션에서 [이벤트 참여하기] 버튼 클릭시
          logAnalyticsEvent({ eventName: 'dailyMission_click_event' });
          navigate('/event');
          break;
        case 2:
          //firebase analytics 오늘의 미션에서 [피드 구경하기] 버튼 클릭시
          logAnalyticsEvent({ eventName: 'dailyMission_click_feed' });
          navigate('/feed');
          break;
      }
      return;
    }
    const { code, result } = await mutateAsync({ pointTypeCode: pointTypeCode + index });
    if (code === '000000') {
      if (result) {
        switch (index) {
          case 0:
            //firebase analytics 오늘의 미션에서 [출석하기] 버튼 클릭시
            logAnalyticsEvent({ eventName: 'dailyMission_click_attend' });
            break;
          case 1:
            //firebase analytics 오늘의 미션에서 [이벤트 참여하기] 버튼 클릭시
            logAnalyticsEvent({ eventName: 'dailyMission_click_event' });
            break;
          case 2:
            //firebase analytics 오늘의 미션에서 [피드 구경하기] 버튼 클릭시
            logAnalyticsEvent({ eventName: 'dailyMission_click_feed' });
            break;
        }

        if (result.history) {
          const txt: Message.ToastEvent = {
            text: `미션 완료! ${result.history[0].point}P 적립되었어요`,
          };
          service.postMessage({
            type: 'toast',
            payload: txt,
          });
        }
      }
      setInformationOfMission(result);

      setList(prevList => {
        const newList = [...prevList];
        newList[index].completed = true;
        return newList;
      });
    }
  };
  const handleCompleteAll = async () => {
    if (isPending) {
      return;
    }
    const { code, result } = await mutateAsync({ pointTypeCode: 12 });
    if (code === '000000') {
      if (result) {
        setInformationOfMission(result);
        if (result.history) {
          //firebase analytics 오늘의 미션 완료 팝업 발생시
          logAnalyticsEvent({ eventName: 'dailyMission_view_complete_popup' });

          await openTakePoint('missionAllComplete', result.history[0].point);
        }
      }
      service.postMessage({
        type: 'open-marketing-push',
        payload: {
          title: '매일 포인트 적립 미션을 알려드려요!',
          subTitle: '놓치면 아쉬운 신규 이벤트와 혜택을 푸시로 받아보세요',
          imgType: 2,
        },
      });
    }
  };
  return (
    <Stack>
      <TodayOfMissionPrimary
        disabled={!informationOfMission.todayOfMission.completed}
        completed={informationOfMission.todayOfMission.rewardReceived}
        handleOnClick={handleCompleteAll}
      />
      {list.map((mission, index) => (
        <MissionListItem
          {...mission}
          isPending={isInfoPending}
          handleOnClick={() => handleComplete(index)}
          key={index}
        />
      ))}
    </Stack>
  );
};
export default TodayOfMission;
