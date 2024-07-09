import { styled } from '@mui/material';
import { InfiniteScroll } from 'components';
import noResultInterestSrc from 'assets/images/pages/mypage/no_result_interest.png';
import noResultApplySrc from 'assets/images/pages/mypage/no_result_apply.png';
import noResultWriteSrc from 'assets/images/pages/mypage/no_result_write.png';

const TabContentHeight = `calc(100dvh - 250px - 102px)`;

// headers
export const TabsHeader = styled('div')`
  position: sticky;
  top: -1px;
  background-color: ${({ theme }) => theme.palette.black2.main};
  z-index: 1;
`;

export const TabsHeaderDesc = styled('div')`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 20px 5px 20px;
`;

export const TabsHeaderTitle = styled('span')(({ theme }) => ({
  ...theme.typography.subHeadingB,
  ...theme.palette.black100,
}));

export const TabsHeaderTotal = styled('span')(({ theme }) => ({
  ...theme.typography.body2,
  ...theme.palette.black70,
}));

// contents
export const TabContentContainer = styled('div')`
  min-height: ${TabContentHeight};
  background-color: ${({ theme }) => theme.palette.black2.main};
`;

export const TabContentInfiniteScroll = styled(InfiniteScroll)`
  padding: 6px 20px 0 20px;
`;

export const TabContentGroupContainer = styled('div')`
  & > * {
    margin-bottom: 16px;
  }
`;

export const NoResultContainer = styled('div')`
  display: flex;
  height: ${TabContentHeight};
  align-items: center;
  justify-content: center;
`;

export const NoResultContentContainer = styled('div')`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 12px;
`;

// icons
export const NoResultInterestIcon = styled(() => (
  <img src={noResultInterestSrc} alt="결과없음 아이콘" />
))``;

export const NoResultApplyIcon = styled(() => (
  <img src={noResultApplySrc} alt="결과없음 아이콘" />
))``;

export const NoResultWriteIcon = styled(() => (
  <img src={noResultWriteSrc} alt="결과없음 아이콘" />
))``;
