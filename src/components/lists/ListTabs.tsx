import { Divider, styled } from '@mui/material';
import React, { CSSProperties, useEffect, useRef } from 'react';

interface ListTabsProps extends ListTabsWrapperProps {
  activeTab: number;
  setActiveTab?: React.Dispatch<React.SetStateAction<number>>;
  tabInfo: TabInfo[];
  showCnt?: boolean;
  onClick?: (value: number) => void;
}
interface ListTabsWrapperProps {
  tabsWrapperStyle?: CSSProperties;
  tabBtnStyle?: CSSProperties;
}
interface TabInfo {
  text: string;
  value: number;
  count?: number;
}
interface TabBtnItemProps {
  tabBtnStyle?: CSSProperties;
  isActive: boolean;
  isTotal: boolean;
  text: string;
  count?: number;
  showCnt?: boolean;
  onClick: () => void;
}

const ListTabsWrapper = styled('div')<ListTabsWrapperProps>(({ theme, tabsWrapperStyle }) => ({
  ...tabsWrapperStyle,
  position: !!tabsWrapperStyle?.position ? tabsWrapperStyle?.position : 'sticky',
  display: 'flex',
  alignItems: 'center',
  margin: !!tabsWrapperStyle?.margin ? tabsWrapperStyle?.margin : '0',
  padding: !!tabsWrapperStyle?.padding ? tabsWrapperStyle?.padding : '0 20px',
  width: '100%',
  height: '50px',
  backgroundColor: !!tabsWrapperStyle?.backgroundColor
    ? tabsWrapperStyle.backgroundColor
    : theme.palette.black2.main,
  whiteSpace: 'nowrap',
  overflowX: 'scroll',
  msOverflowStyle: 'none',
  top: !!tabsWrapperStyle?.top ? tabsWrapperStyle?.top : 0,
  zIndex: 10,
  scrollbarWidth: 'none',
  '::-webkit-scrollbar': {
    display: 'none',
  },

  [theme.breakpoints.up('lg')]: {
    maxWidth: '884px',
  },
}));
const TabBtn = styled('button')<{ tabBtnStyle?: CSSProperties; isActive: boolean }>(
  ({ theme, tabBtnStyle, isActive = false }) => ({
    ...theme.typography.body2,
    ...tabBtnStyle,
    padding: 0,
    backgroundColor: 'transparent',
    border: 'none',
    color: isActive ? theme.palette.black90.main : theme.palette.black40.main,
    fontWeight: isActive ? theme.typography.body2M.fontWeight : theme.typography.body2.fontWeight,
  }),
);
const TabDivider = styled(Divider)({
  margin: '0 10px',
  height: '14px',
});

const TabBtnItem = ({
  tabBtnStyle,
  isActive,
  isTotal,
  text,
  count,
  showCnt = false,
  onClick,
}: TabBtnItemProps) => (
  <>
    {!isTotal && <TabDivider orientation="vertical" />}
    <TabBtn tabBtnStyle={tabBtnStyle} isActive={isActive} onClick={onClick}>
      {text}
      {!isTotal && showCnt && !!count && ` ${Math.min(count, 999)}${count > 999 ? '+' : ''}`}
    </TabBtn>
  </>
);

const ListTabs = ({
  tabBtnStyle,
  activeTab,
  tabInfo,
  showCnt = false,
  tabsWrapperStyle,
  onClick,
}: ListTabsProps) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!!scrollRef.current) {
      const curPosition = scrollRef.current.scrollLeft;
      const windowWidth = window.innerWidth;
      const xPosition =
        (scrollRef.current.scrollWidth / tabInfo.length) *
          tabInfo.findIndex(el => el.value === activeTab) -
        windowWidth / 2;
      if (!curPosition)
        scrollRef.current?.scrollTo({ top: 0, left: xPosition, behavior: 'smooth' });
    }
  }, [activeTab, scrollRef.current]);

  return (
    <ListTabsWrapper tabsWrapperStyle={tabsWrapperStyle} ref={scrollRef}>
      {tabInfo.map(info => (
        <TabBtnItem
          key={info.value}
          tabBtnStyle={tabBtnStyle}
          isActive={info.value === activeTab}
          isTotal={info.value === 0}
          text={info.text}
          showCnt={showCnt}
          count={info.value !== 0 && info.count ? info.count : 0}
          onClick={!!onClick ? () => onClick(info.value) : () => {}}
        />
      ))}
    </ListTabsWrapper>
  );
};

export default ListTabs;
