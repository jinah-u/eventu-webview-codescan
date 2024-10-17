import { InformationOfPointState, PointHistory, PointType } from 'services/pointService';
import * as S from '../PointHistory.style';
import { EventUList } from 'components';
import DateTimeUtils from '../../../../utils/dateTimeUtils';
import PointHistoryEmptyState from './PointHistoryEmptyState';
import { Box, Container, Divider, styled } from '@mui/material';
import PointHistoryListSkeleton from 'components/skeletons/PointHistoryListSkeleton';
import background from 'assets/images/empty/empty_profile.png';

interface PointHistoryListProps extends Pick<InformationOfPointState, 'pointHistoryList'> {
  pointTypes: PointType[];
  isLoading: boolean;
}

interface PointHistoryListItemProps {
  pointHistory: PointHistory;
  pointTypes: PointType[];
}
const PointHistoryEmptyContainer = styled(Container)({
  height: '90vh',
  display: 'flex',
  flexDirection: 'row',
  justifyContent: 'center',
});
const PointHistoryEmptyContentsBox = styled(Box)({
  height: 'fit-content',
  paddingTop: 200,
});
const PointHistoryEmptyImgBox = styled(Box)({
  width: 200,
  height: 200,
  background: `center / cover no-repeat url(${background})`,
});
const PointHistoryEmptyText = styled('span')(({ theme }) => ({
  ...theme.typography.body1B,
  textAlign: 'center',
}));
const PointHistoryEmpty = () => {
  return (
    <PointHistoryEmptyContainer>
      <PointHistoryEmptyContentsBox>
        <PointHistoryEmptyImgBox></PointHistoryEmptyImgBox>
        <PointHistoryEmptyText>포인트 내역이 없어요(임시)</PointHistoryEmptyText>
      </PointHistoryEmptyContentsBox>
    </PointHistoryEmptyContainer>
  );
};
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

const PointHistoryList = ({ pointHistoryList, pointTypes, isLoading }: PointHistoryListProps) => {
  if (!pointHistoryList || pointHistoryList.length === 0) {
    return <PointHistoryEmptyState />;
  }

  return (
    <S.PointHistoryListContainer>
      <S.ListTitle>포인트 내역</S.ListTitle>
      <Divider style={{ margin: 0 }} />
      {isLoading ? (
        <PointHistoryListSkeleton />
      ) : (
        <EventUList listType={'pointList'}>
          {pointHistoryList.length > 0 ? (
            pointHistoryList.map((pointHistory, index) => (
              <PointHistoryListItem
                key={index}
                pointHistory={pointHistory}
                pointTypes={pointTypes}
              />
            ))
          ) : (
            <PointHistoryEmpty />
          )}
        </EventUList>
      )}
    </S.PointHistoryListContainer>
  );
};
export default PointHistoryList;
