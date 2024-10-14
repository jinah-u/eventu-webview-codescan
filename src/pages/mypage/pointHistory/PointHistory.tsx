import * as S from './PointHistory.style';
import usePointQuery from '../../../queries/usePointQuery';
import { useEffect, useState } from 'react';
import { InformationOfPointState, PointHistory, PointType } from 'services/pointService';
import CurrentPoint from './components/CurrentPoint';
import SchedulePoints from './components/SchedulePoints';
import PointHistoryList from './components/PointHistoryList';
import dayjs from 'dayjs';
import { Divider } from '@mui/material';

interface InformationOfPointInterface extends InformationOfPointState {
  getVisiblePointHistory(): PointHistory[];
}

class InformationOfPoint implements InformationOfPointInterface {
  havePoint: number;
  getSchedulePoint: number;
  extinctSchedulePoint: number;
  pointHistoryList: PointHistory[];

  constructor(
    havePoint: number,
    getSchedulePoint: number,
    extinctSchedulePoint: number,
    pointHistoryList: PointHistory[],
  ) {
    this.havePoint = havePoint ?? 0;
    this.getSchedulePoint = getSchedulePoint ?? 0;
    this.extinctSchedulePoint = extinctSchedulePoint ?? 0;
    this.pointHistoryList = pointHistoryList ?? [];
  }

  getVisiblePointHistory(): PointHistory[] {
    return this.pointHistoryList.filter(history =>
      history.getScheduleDtm ? dayjs().isAfter(dayjs(history.getScheduleDtm)) : true,
    );
  }
}

const PointHistoryPage = () => {
  const [information, setInformation] = useState<InformationOfPointInterface>(
    new InformationOfPoint(0, 0, 0, []),
  );
  const [pointTypes, setPointTypes] = useState<PointType[]>([]);
  const { useGetInformationOfPoint, useGetPointTypes } = usePointQuery();
  const { data: typeData } = useGetPointTypes();
  const { data: historyData, isLoading } = useGetInformationOfPoint();
  useEffect(() => {
    console.log(typeData?.result);
    if (typeData?.result) {
      setPointTypes(typeData.result);
    }
  }, [typeData]);
  useEffect(() => {
    console.log(historyData?.result);
    if (historyData?.result) {
      const { havePoint, getSchedulePoint, extinctSchedulePoint, pointHistoryList } =
        historyData.result;
      setInformation(
        new InformationOfPoint(havePoint, getSchedulePoint, extinctSchedulePoint, pointHistoryList),
      );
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
      <Divider style={{ margin: 0, borderWidth: 4 }} />
      <PointHistoryList
        pointHistoryList={information.getVisiblePointHistory()}
        pointTypes={pointTypes}
        isLoading={isLoading}
      />
    </S.Container>
  );
};

export default PointHistoryPage;
