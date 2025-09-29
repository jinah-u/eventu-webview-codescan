import { styled } from '@mui/material';
import { InfiniteScroll } from 'components';

const TabContentHeight = `calc(100dvh - 250px - 102px)`;

// headers
export const TabsHeader = styled('div')`
  position: sticky;
  top: -1px;
  z-index: 1;
  background-color: #fafafa;
`;

export const TabsHeaderDesc = styled('div')`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 20px 5px;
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
`;

export const TabContentInfiniteScroll = styled(InfiniteScroll)`
  margin: 12px 0 30px;
  padding: 0 20px;
  display: flex;
  gap: 16px;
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
export const NoResultInterestIcon = styled('div')`
  width: 70px;
  height: 70px;

  img {
    width: 100%;
    height: 100%;
  }
`;

export const NoResultApplyIcon = styled('div')`
  width: 70px;
  height: 70px;

  img {
    width: 100%;
    height: 100%;
  }
`;

export const NoResultWriteIcon = styled('div')`
  width: 70px;
  height: 70px;

  img {
    width: 100%;
    height: 100%;
  }
`;
