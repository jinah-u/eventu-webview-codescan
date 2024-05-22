import { styled } from '@mui/material';
import SearchBrandPrizeItem from './SearchBrandPrizeItem';
import { ResultData, SearchEventResponse, SearchKeywordResponse } from 'Search';
import React from 'react';
import dayjs from 'dayjs';
import { EventCard } from '../../../components';
import { useSearchParams } from 'react-router-dom';

interface SearchResultListProps {
  setActiveTab?: React.Dispatch<React.SetStateAction<number>>;
  resultData: ResultData;
  isTotal?: boolean;
}
interface ResultItemsWrapperProps {
  dataValue: number;
}

const SearchResultListWrapper = styled('div')({
  padding: '0 20px 40px',
});
const ResultTitle = styled('div')(({ theme }) => ({
  ...theme.typography.body1B,
  marginBottom: '20px',
  lineHeight: '24px',
  color: theme.palette.black80.main,
}));
const ResultItemsWrapper = styled('div', {
  shouldForwardProp: prop => prop !== 'dataValue',
})<ResultItemsWrapperProps>(({ dataValue }) => ({
  display: 'grid',
  rowGap: dataValue === 1 ? '36px' : '16px',
}));
const ViewMoreBtnWrapper = styled('div')({
  display: 'flex',
  justifyContent: 'center',
  marginTop: '20px',
});
const ViewMoreBtn = styled('button')(({ theme }) => ({
  ...theme.typography.body3,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '0, 12px',
  height: '30px',
  backgroundColor: 'white',
  border: `1px solid ${theme.palette.black90.main}`,
  borderRadius: '40px',
  lineHeight: '18px',
  color: theme.palette.black90.main,
}));
const HighLight = styled('span')(({ theme }) => ({
  color: theme.palette.brand50.main,
}));

const SearchResultList = ({ setActiveTab, resultData, isTotal = false }: SearchResultListProps) => {
  const [searchParams, setSearchParms] = useSearchParams();

  const searchWordParam = searchParams.get('searchWord');

  const title = resultData.text;
  const data = isTotal ? resultData.data?.slice(0, 4) : resultData.data;

  const handleClickViewMoreBtn = () => {
    !!setActiveTab && setActiveTab(resultData.value);
  };

  return (
    <SearchResultListWrapper>
      <ResultTitle>{title}</ResultTitle>
      <ResultItemsWrapper dataValue={resultData.value}>
        {data?.map(data => {
          if (resultData.value === 1) {
            const brandPrizeData = data as SearchKeywordResponse;
            return (
              <SearchBrandPrizeItem
                key={brandPrizeData.keyword_id}
                categoryNm={brandPrizeData.category_nm}
                keywordNm={brandPrizeData.keyword_nm}
                // thumbnailImgUrl={brandPrizeData.thumbnail_img_url}
                thumbnailImgUrl={
                  'https://i.namu.wiki/i/9p8OVxJTce_f2HnuZF1QOU6qMSHqXBHdkcx3q_hlGxvhcyaOXKxBVyoDkeg-Cb4Nx2p60W0AUh6RzjAH59vHwQ.svg'
                }
              />
            );
          }
          if (resultData.value === 2) {
            const eventData = data as SearchEventResponse;
            return (
              <EventCard
                key={eventData.event_id}
                // image={eventData.thumbnail_img_url}
                image={'https://thumb.mt.co.kr/06/2023/12/2023122717243956031_2.jpg'}
                eventNm={eventData.event_nm}
                paticipants={eventData.total_apply_member_cnt || 0}
                eventEndDt={dayjs.unix(eventData.event_end_dt || 0)}
                prizeList={[
                  eventData.apply_platform_nm || '',
                  eventData.keyword_nm || '',
                  eventData.apply_type_nm || '',
                ]}
                eventApplyType={0}
                onClick={() => alert('event card click')}
              />
            );
          }
        })}
      </ResultItemsWrapper>
      {isTotal && resultData.data && resultData.data.length > 4 && (
        <ViewMoreBtnWrapper>
          <ViewMoreBtn onClick={handleClickViewMoreBtn}>
            <HighLight>{searchWordParam}</HighLight>&nbsp;검색결과 더보기
          </ViewMoreBtn>
        </ViewMoreBtnWrapper>
      )}
    </SearchResultListWrapper>
  );
};

export default SearchResultList;
