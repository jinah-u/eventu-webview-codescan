import { styled } from '@mui/material';
import { ReactComponent as CloseIcon } from 'assets/icons/ico_close_angular.svg';
import React from 'react';

interface Keyword {
  keyword: String;
}

const RecentKeywordsHeader = styled('div')({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '16px',
  lineHeight: '24px',
});
const RecentKeywordsTitle = styled('span')(({ theme }) => ({
  ...theme.typography.body1B,
  color: theme.palette.black80.main,
}));
const RecentKeywordsDeleteBtn = styled('button')(({ theme }) => ({
  ...theme.typography.body3,
  backgroundColor: 'transparent',
  border: 'none',
  color: theme.palette.black50.main,
}));
const KeywordLineWrapper = styled('div')(({ theme }) => ({
  ...theme.typography.body2,
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '16px',
  paddingRight: '4px',
  lineHeight: '24px',
  color: theme.palette.black80.main,
}));
const CloseIconBtn = styled('button')({
  backgroundColor: 'transparent',
  border: 'none',
  marginLeft: '32px',
});

const KeywordLine = ({ keyword }: Keyword) => {
  return (
    <KeywordLineWrapper>
      {keyword}
      <CloseIconBtn>
        <CloseIcon />
      </CloseIconBtn>
    </KeywordLineWrapper>
  );
};

const RecentKeywords = () => {
  return (
    <>
      <RecentKeywordsHeader>
        <RecentKeywordsTitle>최근 검색어</RecentKeywordsTitle>
        <RecentKeywordsDeleteBtn>전체 삭제</RecentKeywordsDeleteBtn>
      </RecentKeywordsHeader>
      <KeywordLine key={1} keyword={'스타벅스'} />
      <KeywordLine key={2} keyword={'치킨'} />
    </>
  );
};

export default RecentKeywords;
