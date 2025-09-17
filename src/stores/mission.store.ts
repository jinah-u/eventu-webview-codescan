import { create } from 'zustand';
import { InformationOfMission } from 'services/benefitService';

interface TodayOfMissionState {
  informationOfMission: InformationOfMission;
}

interface TodayOfMissionAction {
  setInformationOfMission: (informationOfMission: InformationOfMission) => void;
}

const missionStore = create<TodayOfMissionState & TodayOfMissionAction>(set => ({
  informationOfMission: {
    attendance: {
      rewardReceived: false,
      completed: false,
    },
    event: {
      rewardReceived: false,
      completed: false,
    },
    feed: {
      rewardReceived: false,
      completed: false,
    },
    video: {
      rewardReceived: false,
      completed: false,
    },
    todayOfMission: {
      rewardReceived: false,
      completed: false,
    },
    todayOfMission2X: {
      rewardReceived: false,
      completed: false,
    },
  },
  setInformationOfMission: informationOfMission => set({ informationOfMission }),
}));
export default missionStore;
