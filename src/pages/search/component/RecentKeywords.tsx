import { styled } from '@mui/material';
import { ReactComponent as CloseIcon } from 'assets/icons/ico_close_angular.svg';
import { useNavigate, useSearchParams } from 'react-router-dom';
import TrackingService from '../../../services/trackingService';

interface RecentKeywordsProps {
  recentKeywords: string[];
  setRecentKeywords: React.Dispatch<React.SetStateAction<string[]>>;
  setIsResearching: React.Dispatch<React.SetStateAction<boolean>>;
  addRecentKeyword: (searchWord: string) => void;
}
interface KeywordLineProps {
  keyword: string;
  onClick: () => void;
  deleteBtnClick: (e: any) => void;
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
  padding: 0,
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
  padding: 0,
});

const KeywordLine = ({ keyword, onClick, deleteBtnClick }: KeywordLineProps) => {
  return (
    <KeywordLineWrapper onClick={onClick}>
      {keyword}
      <CloseIconBtn onClick={deleteBtnClick}>
        <CloseIcon />
      </CloseIconBtn>
    </KeywordLineWrapper>
  );
};

const RecentKeywords = ({
  recentKeywords,
  setRecentKeywords,
  setIsResearching,
  addRecentKeyword,
}: RecentKeywordsProps) => {
  const navigate = useNavigate();

  const [searchParams, setSearchParms] = useSearchParams();
  const searchWordParam = searchParams.get('searchWord');
  const activeTab = Number(searchParams.get('activeTab')) || 0;

  const trackingService = new TrackingService();

  const handleClickKeyword = (selectKeyword: string) => {
    addRecentKeyword(selectKeyword);
    setIsResearching(false);
    trackingService.track({ searchWord: selectKeyword });
    if (searchWordParam === selectKeyword)
      navigate(`/search?searchWord=${selectKeyword}&activeTab=${activeTab}`);
    else navigate(`/search?searchWord=${selectKeyword}`);
  };

  const handleDeleteBtn = (e: any, selectKeyword: string) => {
    e.stopPropagation();

    const recentRecords = localStorage.getItem('recent-keywords');
    const allRecentKeywords: string[] = !!recentRecords ? JSON.parse(recentRecords) : [];

    const newRecords: string[] = allRecentKeywords.filter(keyword => keyword !== selectKeyword);
    setRecentKeywords(newRecords.slice(0, 10));
    localStorage.setItem('recent-keywords', JSON.stringify(newRecords));
  };

  const handleDeleteAllBtn = () => {
    setRecentKeywords([]);
    localStorage.removeItem('recent-keywords');
  };

  return (
    <>
      <RecentKeywordsHeader>
        <RecentKeywordsTitle>최근 검색어</RecentKeywordsTitle>
        <RecentKeywordsDeleteBtn onClick={() => handleDeleteAllBtn()}>
          전체 삭제
        </RecentKeywordsDeleteBtn>
      </RecentKeywordsHeader>
      {recentKeywords.map(keyword => (
        <KeywordLine
          key={keyword}
          keyword={keyword}
          onClick={() => handleClickKeyword(keyword)}
          deleteBtnClick={(e: any) => handleDeleteBtn(e, keyword)}
        />
      ))}
    </>
  );
};

export default RecentKeywords;
