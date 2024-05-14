import RecentKeywords from './component/RecentKeywords';
import { Divider, styled } from '@mui/material';
import RecommendKeywords from './component/RecommendKeywords';
import { ReactComponent as NoResultImg } from 'assets/images/list/no_result.svg';

interface SearchDefaultProps {
  noMatchKeyword?: boolean;
  noSearchResult?: boolean;
}

interface NoResultImgWrapperProps {
  isWithText: boolean;
}

const SearchDefaultWrapper = styled('div')({
  padding: '20px 20px 0',
});
const NoResultImgWrapper = styled('div', {
  shouldForwardProp: prop => prop !== 'isWithText',
})<NoResultImgWrapperProps>(({ isWithText }) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: isWithText ? '152px' : '165px',
}));
const NoResultText = styled('div')(({ theme }) => ({
  ...theme.typography.subHeading,
  marginBottom: '32px',
  textAlign: 'center',
  lineHeight: '32px',
  color: theme.palette.black80.main,
}));

const NoResultItem = ({ noSearchResult }: SearchDefaultProps) => (
  <>
    <NoResultImgWrapper isWithText={!!noSearchResult}>
      <NoResultImg />
    </NoResultImgWrapper>
    {noSearchResult && <NoResultText>검색결과가 없어요.</NoResultText>}
  </>
);

const SearchDefault = ({ noMatchKeyword, noSearchResult }: SearchDefaultProps) => {
  return (
    <SearchDefaultWrapper>
      {noMatchKeyword || noSearchResult ? (
        <NoResultItem noSearchResult={noSearchResult} />
      ) : (
        <>
          <RecentKeywords />
          <Divider style={{ marginTop: 0 }} />
        </>
      )}
      <RecommendKeywords noSearchResult={noSearchResult} />
    </SearchDefaultWrapper>
  );
};

export default SearchDefault;
