import { Box, Container, styled } from '@mui/material';
import { FixedBottomContainer } from '../../../components/containers/FixedContainer';
import { EventUCheckbox, EventUChip, EventUInput, EventUTypography, ProgressBar } from 'components';
import imgEventBg from 'assets/images/pages/event/img_event_bg.png';
import InfinityScroll from 'components/lists/InfinityScroll';
import { eventUColor } from 'constants/colors';

export const Entry = {
  PageContainer: styled(Container)`
    background: ${({ theme }) => theme.palette.white.main};
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0 20px;
    overscroll-behavior-x: contain;
    touch-action: pan-y;
    .background-image {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .foreground-image {
      position: absolute; /* 부모 요소(.container)를 기준으로 위치 지정 */
      top: 50%; /* 부모 높이의 50% 지점 */
      left: 50%; /* 부모 너비의 50% 지점 */
      transform: translate(-50%, -50%); /* 이미지 자체 크기의 절반만큼 이동하여 중앙 정렬 */
      width: 238px; /* 100P 이미지의 너비 (필요에 따라 조절) */
      height: auto; /* 이미지 비율 유지 */
    }
  `,
  ImageContainer: styled('div')`
    position: relative;
    margin-bottom: 66px;
  `,
};

export const Platform = {
  PageContainer: styled(Container)`
    display: flex;
    flex-direction: column;
    align-items: center;
    background: url(${imgEventBg}) no-repeat bottom center;
    background-size: contain;
    min-height: 100vh;
  `,
  ItemContainer: styled('div')`
    padding: 0 20px;
    width: 100%;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    align-items: center;
    justify-content: space-between;
  `,
};

export const Host = {
  StyledInfinityScroll: styled(InfinityScroll)({}),
  EventChipsList: styled(Box)({
    display: 'flex',
    gap: '8px',
    overflowX: 'scroll',
    scrollbarWidth: 'none',
    webkitScrollbar: 'none',
  }),
  EventBoxWrapper: styled(Box)({
    boxShadow: 'rgba(0, 0, 0, 0.1)',
    border: '1px solid #eee',
    borderRadius: '20px',
    padding: '20px',
    marginBottom: '10px',
    backgroundColor: eventUColor.white,
  }),
  SearchResultContainer: styled(Box)({
    width: '100%',
    height: 'calc(100% - 300px)',
    flexGrow: 1,
    overflowY: 'auto',
    zIndex: 1,
    position: 'absolute',
  }),
  HostSearchContainer: styled(Box)({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '10px',
    padding: '0 20px',
    backgroundColor: eventUColor.white,
  }),
  HostInput: styled(EventUInput)({
    width: '100%',
  }),
  SearchTitleContainer: styled(Box)({
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    padding: '20px 20px 20px',
  }),
  SearchResultTextContainer: styled(Box)<{ hasData?: boolean }>(props => ({
    padding: '10px 36px 30px',
    ...(props.hasData && {
      borderBottomRightRadius: '20px',
      borderBottomLeftRadius: '20px',
      boxShadow: '0px 3px 8px 0px rgba(0, 0, 0, 0.10)',
      zIndex: 2,
      backgroundColor: eventUColor.white,
    }),
  })),
  HostChipWrapper: styled(Box)(props => ({
    backgroundColor: (props.theme as any).palette.black2.main,
    borderRadius: '100px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4px',
  })),
  HandImage: styled('img')({
    position: 'absolute',
    right: 0,
    width: '87px',
  }),
};

export const PageContainer = styled(Container)`
  max-width: 430px;
  display: flex;
  flex-direction: column;
`;

export const FooterContainer = styled(FixedBottomContainer)`
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 0;
  background-color: ${({ theme }) => theme.palette.white.main};
  border: 0;
  border-top: 1px solid ${({ theme }) => theme.palette.black6.main};
  z-index: 3;
`;

export const ChipTextWrap = styled('div')`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 6px;
`;
export const TitleContainer = styled('div')`
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 100%;
  padding: 20px;
  position: relative;
`;

export const StepProgressBar = styled(ProgressBar)`
  max-width: 430px;
  width: 100%;
  height: 6px;
  border-radius: 0;
  position: fixed;
  bottom: 72.5px;

  .MuiLinearProgress-bar {
    border-radius: 0;
  }
`;
export const InputContainer = styled('div')`
  display: flex;
  flex-direction: column;
  gap: 22px;
  padding: 0 20px 100px;
`;

export const LoadingContainer = styled(Box)`
  display: flex;
  justify-content: center;
  padding: 20px;
`;

export const LabelWrap = styled(Box)`
  display: flex;
  gap: 4px;
`;

export const Step2 = {
  DateRangeContainer: styled(Box)`
    display: flex;
    align-items: center;
    gap: 7px;
  `,

  StyledFieldWrapper: styled(Box)`
    flex: 1;
    min-width: 0;
  `,

  StyledTypographyWrapper: styled(Box)`
    margin-bottom: 4px;
    display: block;
  `,

  ItemWrapper: styled(Box)`
    padding: 0 20px;
  `,
};
interface ResultsContainerProps {
  hasSelectedKeywords: boolean;
}

export const Step3 = {
  PageContent: styled('div')`
    display: flex;
    flex-direction: column;
    gap: 16px;
  `,

  SearchSectionContainer: styled('div')`
    position: sticky;
    top: 0;
    background-color: white;
    z-index: 10;
    padding-bottom: 10px;
  `,

  SearchInputWrapper: styled('div')`
    padding: 0 20px;
  `,

  SuggestionAndResultContainer: styled('div')`
    margin-top: 8px;
    padding: 0 20px;
  `,

  ResultsContainer: styled('div')<ResultsContainerProps>`
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 10px 20px;
    height: calc(100vh - ${({ hasSelectedKeywords }) => (hasSelectedKeywords ? '300px' : '240px')});
  `,

  ResultItemCheckbox: styled(EventUCheckbox)`
    margin-left: auto;
    margin-right: 0;
    flex-shrink: 0;
    > span {
      padding: 0;
    }
  `,

  ResultItem: styled('div')`
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-radius: 8px;
    background-color: white;
    cursor: pointer;
    padding: 10px 0;
  `,

  SelectedKeywordsContainer: styled('div')`
    bottom: 79px;
    position: absolute;
    width: 100%;
    display: flex;
    overflow-x: auto;
    padding: 6px 20px;
    gap: 6px;
    background-color: ${({ theme }) => theme.palette.white.main};
    overflow: hidden;
    max-width: 430px;
    overflow-x: scroll;
    // 스크롤바 숨기기
    &::-webkit-scrollbar {
      display: none;
    }
    scrollbar-width: none; // Firefox
    -ms-overflow-style: none; // IE and Edge
  `,

  SelectedKeywordChip: styled(EventUChip)`
    flex-shrink: 0; // 칩 크기 고정
    height: auto;

    & .MuiChip-label {
      padding: 7px 4px 7px 12px !important;
    }

    & .MuiChip-deleteIcon {
      margin-left: 4px !important; // 삭제 아이콘 마진 적용
    }
  `,

  ResultInfo: styled('div')`
    display: flex;
    flex-direction: column;
    overflow: hidden;
    min-width: 0;
  `,

  LoadingContainer: styled(Box)`
    display: flex;
    justify-content: center;
    padding: 20px;
  `,

  NoResultContainer: styled(Box)`
    display: flex;
    padding: 8px 36px 0;
  `,

  FlexGrowWrapper: styled('div')`
    flex: 1;
    min-width: 0;
    overflow: hidden;
  `,

  TruncatedText: styled(EventUTypography)`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,
};

export const Step4 = {
  InputContainer: styled(Box)`
    padding: 0 20px;
  `,

  Lifter: styled('div')<{ extraHeight?: number }>`
    height: ${({ extraHeight }) => 84 + (extraHeight ?? 0)}px;
  `,
};

export const End = {
  PageContainer: styled('div')`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  `,
  TextContainer: styled('div')`
    position: relative;
    padding-top: 100px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    row-gap: 16px;
    text-align: center;
    z-index: 1;
  `,
  ImageContainer: styled('div')`
    padding: 80px 0;
    // height: calc(100vh - 208px - 72px);
    display: flex;
    align-items: center;
  `,
  BackgroundContainer: styled('img')`
    position: absolute;
    top: -34px;
    left: 0;
    width: 100%;
  `,
};
