import * as S from './PointHistory.style';
import usePointQuery from '../../../queries/usePointQuery';
import { useEffect, useState } from 'react';
import { InformationOfPointState } from 'services/pointService';
import CurrentPoint from './components/CurrentPoint';
import SchedulePoints from './components/SchedulePoints';
import PointHistoryList from './components/PointHistoryList';
import { Divider } from '@mui/material';
import { PostMessageService } from 'services';
import { usePostMessage } from 'hooks';

interface InformationOfPointInterface extends InformationOfPointState {}

class InformationOfPoint implements InformationOfPointInterface {
  havePoint: number;
  getSchedulePoint: number;
  extinctSchedulePoint: number;

  constructor(havePoint: number, getSchedulePoint: number, extinctSchedulePoint: number) {
    this.havePoint = havePoint ?? 0;
    this.getSchedulePoint = getSchedulePoint ?? 0;
    this.extinctSchedulePoint = extinctSchedulePoint ?? 0;
  }
}

const PointHistoryPage = () => {
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  const [information, setInformation] = useState<InformationOfPointInterface>(
    new InformationOfPoint(0, 0, 0),
  );
  const { useGetInformationOfPoint } = usePointQuery();
  const { data: historyData } = useGetInformationOfPoint();

  useEffect(() => {
    console.log(historyData?.result);
    console.log('hihihihhi');
    if (historyData?.result) {
      //firebase analytics 포인트 페이지 도달시
      logAnalyticsEvent({
        eventName: 'my_view_point',
        params: { total_points: historyData?.result?.havePoint },
      });

      const { havePoint, getSchedulePoint, extinctSchedulePoint } = historyData.result;
      setInformation(new InformationOfPoint(havePoint, getSchedulePoint, extinctSchedulePoint));
    }
  }, [historyData]);

  return (
    <S.Container>
      <S.PointParts>
        <CurrentPoint havePoint={information.havePoint} />
        <SchedulePoints
          getSchedulePoint={information.getSchedulePoint}
          extinctSchedulePoint={information.extinctSchedulePoint}
        />
      </S.PointParts>
      <PointHistoryList />
    </S.Container>
  );
};

export default PointHistoryPage;
