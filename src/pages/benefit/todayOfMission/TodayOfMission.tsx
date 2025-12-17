import { Stack } from '@mui/material';
import { ItemImg } from './todayOfMission.style';
import TodayOfMissionPrimary from './components/TodayOfMissionPrimary';
import MissionListItem, { MissionListItemProps } from './components/MissionListItem';
import { useEffect, useState } from 'react';
import { useModal, usePostMessage } from 'hooks';
import { PostMessageService } from 'services';
import attendanceIcon from 'assets/images/pages/benefit/item_attendance.png';
import eventApplyIcon from 'assets/images/pages/benefit/item_event_apply.png';
import feedIcon from 'assets/images/pages/benefit/item_feed.png';
import videoIcon from 'assets/images/pages/benefit/item_video.png';
import { missionStore } from 'stores';
import useMissionQuery from 'queries/useMissionQuery';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import dayjs from 'dayjs';
import { Message } from '../../../types';
import { PLACEMENT_CD } from 'constants/ad';
import { eventUColor } from 'constants/colors';
import { useGetAd } from 'queries/useAdQuery';
import useTodayMissionVideoAttempts from 'hooks/useTodayMissionVideoAttempts';
import useWindowOpenNavigate from 'hooks/useWindowOpenNavigate.hook';

const VIDEO_IDS = {
  VIDEO_MISSION: 'videoMission',
  TODAY_MISSION_2X: 'todayMission2X',
};

const INITIAL_LIST = [
  {
    icon: <ItemImg src={attendanceIcon} />,
    description: { top: '오늘도 이벤트U 출석!', bottom: '출석하기' },
    rewardReceived: false,
    completed: false,
  },
  {
    icon: <ItemImg src={eventApplyIcon} />,
    description: { top: '경품이 쏟아진다!', bottom: '이벤트 참여하기' },
    rewardReceived: false,
    completed: false,
  },
  {
    icon: <ItemImg src={feedIcon} />,
    description: { top: '새로운 이벤트 발견!', bottom: '피드 구경하기' },
    rewardReceived: false,
    completed: false,
  },
  {
    icon: <ItemImg src={videoIcon} />,
    description: { top: '추가 포인트 적립!', bottom: '광고 보기' },
    rewardReceived: false,
    completed: false,
  },
];

const TodayOfMission = () => {
  const service = new PostMessageService();
  const { logAnalyticsEvent, showRewardVideo } = usePostMessage(service);
  const appInfo = window.AppInfo;
  const navigate = useCustomNavigate();
  const { openNavigate } = useWindowOpenNavigate();

  const { useGetInformationOfMission, useRequestMissionReward } = useMissionQuery();
  const informationOfMission = missionStore(state => state.informationOfMission);
  const setInformationOfMission = missionStore(state => state.setInformationOfMission);
  const { openTakePoint, openNoAd, openConfirm } = useModal(service);
  const [list, setList] = useState<Omit<MissionListItemProps, 'isPending'>[]>(INITIAL_LIST);
  const {
    data,
    isPending: isInfoPending,
    isSuccess: isGetInfoSuccess,
  } = useGetInformationOfMission(dayjs().unix());
  const missionReward = useRequestMissionReward();
  const todayMissionAd = useGetAd(PLACEMENT_CD.P_201105);
  const videoMissionAd = useGetAd(PLACEMENT_CD.P_201106);
  const videoAttempts = useTodayMissionVideoAttempts(service.isWebView);

  useEffect(() => {
    if (data && isGetInfoSuccess) {
      setInformationOfMission(data.result);
    }
  }, [data, isGetInfoSuccess, setInformationOfMission]);

  useEffect(() => {
    setList(prev =>
      prev.map((item, index) => ({
        ...item,
        rewardReceived:
          index === 0
            ? informationOfMission.attendance.rewardReceived
            : index === 1
              ? informationOfMission.event.rewardReceived
              : index === 2
                ? informationOfMission.feed.rewardReceived
                : index === 3
                  ? informationOfMission.video.rewardReceived
                  : false,
        completed:
          index === 0
            ? informationOfMission.attendance.completed
            : index === 1
              ? informationOfMission.event.completed
              : index === 2
                ? informationOfMission.feed.completed
                : index === 3
                  ? informationOfMission.video.completed
                  : false,
      })),
    );
  }, [informationOfMission]);

  const handleClickListItem = async (index: number) => {
    // 비디오 광고 미션인 경우
    if (index === 3) {
      const adData = videoMissionAd.data?.result;
      adData &&
        showRewardVideo(
          VIDEO_IDS.VIDEO_MISSION,
          appInfo?.os === 'ios'
            ? adData.placement.adpopcornIosPlacementId
            : adData.placement.adpopcornAosPlacementId,
        );
    }
    // 비디오 광고 미션이 아닌 경우
    else {
      if (list[index].completed) {
        grantNormalMissionReward(index);
      } else {
        switch (index) {
          case 0:
            navigate('/benefit/attendance');
            break;
          case 1:
            navigate('/event');
            break;
          case 2:
            navigate('/feed');
            break;
        }
      }
    }
  };

  const handleClickTodayMissionReward = () => {
    grantTodayMissionReward({ is2X: false });
  };

  const handleClickTodayMission2XReward = () => {
    const adData = todayMissionAd.data?.result;
    adData &&
      showRewardVideo(
        VIDEO_IDS.TODAY_MISSION_2X,
        appInfo?.os === 'ios'
          ? adData.placement.adpopcornIosPlacementId
          : adData.placement.adpopcornAosPlacementId,
      );
  };

  const grantNormalMissionReward = async (index: number) => {
    const pointTypeCode = index === 0 ? 9 : index === 1 ? 10 : index === 2 ? 11 : 23;
    const { code, result } = await missionReward.mutateAsync({ pointTypeCode });
    if (code === '000000') {
      if (result?.history) {
        const txt: Message.ToastEvent = {
          text: `미션 완료! ${result.history[0].point}P 적립되었어요`,
        };
        service.postMessage({
          type: 'toast',
          payload: txt,
        });
      }
      setInformationOfMission(result);
      setList(prevList => {
        const newList = [...prevList];
        newList[index].completed = true;
        return newList;
      });
    }
  };

  const grantTodayMissionReward = async ({ is2X }: { is2X: boolean }) => {
    const pointTypeCode = is2X ? 24 : 12;
    const { code, result } = await missionReward.mutateAsync({ pointTypeCode });
    if (code === '000000') {
      logAnalyticsEvent({
        eventName: 'complete_mission',
        params: { mission_type: is2X ? 'AD' : 'general' },
      });

      if (result) {
        setInformationOfMission(result);
        result.history && (await openTakePoint('missionAllComplete', result.history[0].point));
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

  // 비디오 광고 종료 시 콜백
  useEffect(() => {
    const onMessage = async (ev: CustomEvent<Message.RewardVideoCloseEvent>) => {
      const VIDEO_ID = ev.detail.id;
      const isPlaybackCompleted = ev.detail && ev.detail.status === 'completed';

      let wasAttemptToday = false;
      if (VIDEO_ID === VIDEO_IDS.VIDEO_MISSION) {
        const lastAttempt = (await videoAttempts.get()).lastVideoMissionAttemptAt;
        wasAttemptToday = dayjs.unix(lastAttempt).isToday();
        await videoAttempts.update('videoMission');
      } else if (VIDEO_ID === VIDEO_IDS.TODAY_MISSION_2X) {
        const lastAttempt = (await videoAttempts.get()).lastTodayMission2XAttemptAt;
        wasAttemptToday = dayjs.unix(lastAttempt).isToday();
        await videoAttempts.update('todayMission2X');
      } else {
        // 오늘의 미션 비디오 광고 이벤트가 아닌 경우
        return;
      }

      if (isPlaybackCompleted || wasAttemptToday) {
        if (VIDEO_ID === VIDEO_IDS.VIDEO_MISSION) {
          grantNormalMissionReward(3);
        }
        if (VIDEO_ID === VIDEO_IDS.TODAY_MISSION_2X) {
          grantTodayMissionReward({ is2X: true });
        }
      } else {
        await openNoAd();
        if (!appInfo?.deviceAdid) {
          const modalResult = await openConfirm({
            title: [{ content: '이벤트유 앱 활동 정보 수집' }],
            description: [
              {
                content: '광고 시청을 통한 포인트 적립을 위해\n사용자 추적 권한 허용이 필요합니다',
              },
              {
                content:
                  '* 서비스 활동 정보 수집에 동의하지 않으면 일부 포인트 적립이 제한될 수 있습니다',
                color: eventUColor.red50,
              },
            ],
            btns: [
              { title: '무시하기', btnType: 'primaryOutline' },
              { title: '가이드 확인', btnType: 'primaryFilled' },
            ],
          });
          modalResult === 'pressConfirm' && openNavigate('/guide/adidSetting');
        }
      }
    };

    window.eventTarget.addEventListener('reward-video-closed', onMessage);
    return () => {
      window.eventTarget.removeEventListener('reward-video-closed', onMessage);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videoAttempts, grantNormalMissionReward, grantTodayMissionReward]);

  return (
    <Stack>
      <TodayOfMissionPrimary
        completed={
          informationOfMission.todayOfMission.completed ||
          informationOfMission.todayOfMission2X.completed
        }
        rewarded={
          informationOfMission.todayOfMission.rewardReceived ||
          informationOfMission.todayOfMission2X.rewardReceived
        }
        isPending={
          isInfoPending ||
          missionReward.isPending ||
          todayMissionAd.isLoading ||
          videoMissionAd.isLoading
        }
        onClickReward={handleClickTodayMissionReward}
        onClickReward2X={handleClickTodayMission2XReward}
      />
      {list.map((mission, index) => (
        <MissionListItem
          {...mission}
          isPending={isInfoPending}
          handleOnClick={() => handleClickListItem(index)}
          key={index}
        />
      ))}
    </Stack>
  );
};
export default TodayOfMission;
