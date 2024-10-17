import { InformationOfPointState, PointHistory, PointType } from 'services/pointService';
import * as S from '../PointHistory.style';
import { EventUList } from 'components';
import DateTimeUtils from '../../../../utils/dateTimeUtils';
import { Divider } from '@mui/material';
import PointHistoryEmptyState from './PointHistoryEmptyState';

interface PointHistoryListProps extends Pick<InformationOfPointState, 'pointHistoryList'> {
  pointTypes: PointType[];
}

interface PointHistoryListItemProps {
  pointHistory: PointHistory;
  pointTypes: PointType[];
}
const PointHistoryListItem = ({
  pointHistory: { point, occurrenceType, occurrenceDtm, pointTypeCode },
  pointTypes,
}: PointHistoryListItemProps) => {
  return (
    <S.ListItem>
      <S.ItemContainer>
        <S.ItemLabelBox>
          <S.ItemLabel>
            {pointTypes.find(type => type.pointTypeCode === pointTypeCode)?.pointTypeName ?? ''}
          </S.ItemLabel>
          <S.ItemDate>{DateTimeUtils.YYYYMMDD(occurrenceDtm)}</S.ItemDate>
        </S.ItemLabelBox>
        <S.ItemPoint isMinus={occurrenceType === 'use'}>
          {occurrenceType === 'get' && '+'}
          {point.toLocaleString()}
        </S.ItemPoint>
      </S.ItemContainer>
    </S.ListItem>
  );
};

const PointHistoryList = ({ pointHistoryList, pointTypes }: PointHistoryListProps) => {
  if (!pointHistoryList || pointHistoryList.length === 0) {
    return <PointHistoryEmptyState />;
  }
  return (
    <S.PointHistoryListContainer>
      <S.ListTitle>포인트 내역</S.ListTitle>
      <Divider style={{ margin: 0 }} />
      <EventUList listType={'pointList'}>
        {pointHistoryList.map((pointHistory, index) => (
          <PointHistoryListItem key={index} pointHistory={pointHistory} pointTypes={pointTypes} />
        ))}
      </EventUList>
    </S.PointHistoryListContainer>
  );
};
export default PointHistoryList;
