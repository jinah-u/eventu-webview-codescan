import { Divider, styled, Theme } from '@mui/material';
import React, { CSSProperties } from 'react';

interface ListTabsProps extends ListTabsWrapperProps {
  activeTab: number;
  setActiveTab: React.Dispatch<React.SetStateAction<number>>;
  tabInfo: TabInfo[];
  showCnt?: boolean;
}
interface ListTabsWrapperProps {
  tabsWrapperStyle?: CSSProperties;
}
interface TabInfo {
  text: string;
  value: number;
  count?: number;
}
interface TabBtnItemProps {
  isActive: boolean;
  isTotal: boolean;
  text: string;
  count?: number;
  showCnt?: boolean;
  onClick: () => void;
}
interface TabBtnStyleProps {
  isActive?: boolean;
}
interface ThemeProps {
  theme: Theme;
}

const ListTabsWrapper = styled('div', {
  shouldForwardProp: prop => prop !== 'tabsWrapperStyle',
})<ListTabsWrapperProps>(({ theme, tabsWrapperStyle }: ListTabsWrapperProps & ThemeProps) => ({
  ...tabsWrapperStyle,
  position: !!tabsWrapperStyle?.position ? tabsWrapperStyle?.position : 'sticky',
  display: 'flex',
  alignItems: 'center',
  margin: !!tabsWrapperStyle?.margin ? tabsWrapperStyle?.margin : '7px 0',
  padding: '0 20px',
  width: '100%',
  height: '50px',
  backgroundColor: theme.palette.black2.main,
  whiteSpace: 'nowrap',
  overflowX: 'scroll',
  top: !!tabsWrapperStyle?.top ? tabsWrapperStyle?.top : 0,
  zIndex: 10,

  '&::-webkit-scrollbar': {
    display: 'none',
  },

  [theme.breakpoints.up('lg')]: {
    maxWidth: '884px',
  },
}));
const TabBtn = styled('button', {
  shouldForwardProp: prop => prop !== 'isActive',
})<TabBtnStyleProps>(({ theme, isActive = false }: TabBtnStyleProps & ThemeProps) => ({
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

const TabBtnItem = ({
  isActive,
  isTotal,
  text,
  count,
  showCnt = false,
  onClick,
}: TabBtnItemProps) => (
  <>
    {(isTotal || (!isTotal && !!count)) && (
      <>
        {!isTotal && <TabDivider orientation="vertical" />}
        <TabBtn isActive={isActive} onClick={onClick}>
          {text}
          {!isTotal && showCnt && !!count && ` ${count}${count > 999 ? '+' : ''}`}
        </TabBtn>
      </>
    )}
  </>
);

const ListTabs = ({
  activeTab,
  setActiveTab,
  tabInfo,
  showCnt = false,
  tabsWrapperStyle,
}: ListTabsProps) => {
  return (
    <ListTabsWrapper tabsWrapperStyle={tabsWrapperStyle}>
      {tabInfo.map(info => (
        <TabBtnItem
          key={info.value}
          isActive={info.value === activeTab}
          isTotal={info.value === 0}
          text={info.text}
          showCnt={showCnt}
          count={info.value !== 0 && info.count ? info.count : 0}
          onClick={() => setActiveTab(info.value)}
        />
      ))}
    </ListTabsWrapper>
  );
};

export default ListTabs;
