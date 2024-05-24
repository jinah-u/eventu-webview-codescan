import { Divider, styled, Theme } from '@mui/material';
import React from 'react';
import { ResultData } from 'Search';

interface SearchResultTabsProps {
  activeTab: number;
  setActiveTab: React.Dispatch<React.SetStateAction<number>>;
  resultDatas: ResultData[];
}
interface TabBtnItemProps {
  isActive: boolean;
  isTotal: boolean;
  text: string;
  count?: number;
  onClick: () => void;
}
interface TabBtnStyleProps {
  isActive?: boolean;
}
interface TabBtnThemeProps extends TabBtnStyleProps {
  theme: Theme;
}

const SearchResultTabsWrapper = styled('div')(({ theme }) => ({
  position: 'fixed',
  display: 'flex',
  alignItems: 'center',
  padding: '0 20px',
  width: '100%',
  height: '50px',
  backgroundColor: theme.palette.black2.main,
  zIndex: 10,

  [theme.breakpoints.up('lg')]: {
    maxWidth: '884px',
  },
}));
const TabBtn = styled('button', {
  shouldForwardProp: prop => prop !== 'isActive',
})<TabBtnStyleProps>(({ theme, isActive = false }: TabBtnThemeProps) => ({
  ...theme.typography.body2,
  padding: 0,
  backgroundColor: 'transparent',
  border: 'none',
  color: isActive ? theme.palette.black90.main : theme.palette.black40.main,
  fontWeight: isActive ? theme.typography.body2M.fontWeight : theme.typography.body2.fontWeight,
}));
const TabDivider = styled(Divider)({
  margin: '0 10px',
  height: '14px',
});

const TabBtnItem = ({ isActive, isTotal, text, count, onClick }: TabBtnItemProps) => (
  <>
    {(isTotal || (!isTotal && !!count)) && (
      <>
        {!isTotal && <TabDivider orientation="vertical" />}
        <TabBtn isActive={isActive} onClick={onClick}>
          {text}
          {!isTotal && !!count && ` ${count}${count > 999 ? '+' : ''}`}
        </TabBtn>
      </>
    )}
  </>
);

const SearchResultTabs = ({ activeTab, setActiveTab, resultDatas }: SearchResultTabsProps) => {
  return (
    <SearchResultTabsWrapper>
      {resultDatas.map(resultData => (
        <TabBtnItem
          key={resultData.value}
          isActive={resultData.value === activeTab}
          isTotal={resultData.value === 0}
          text={resultData.text}
          count={resultData.data?.length}
          onClick={() => setActiveTab(resultData.value)}
        />
      ))}
    </SearchResultTabsWrapper>
  );
};

export default SearchResultTabs;
