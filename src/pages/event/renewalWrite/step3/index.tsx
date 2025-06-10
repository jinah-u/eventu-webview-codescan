import EventUTypography from '../../../../components/typography/EventUTypography';
import {
  ChipTextWrap,
  FooterContainer,
  LabelWrap,
  StepProgressBar,
  TitleContainer,
} from '../event.write.style';
import { EventUBtn, EventUCheckbox } from '../../../../components';
import EventUChip from '../../../../components/chips/EventUChip';
import { useState, useEffect, useRef, useMemo } from 'react';
import { styled } from '@mui/material';
import { Keyword, Search, Event } from 'types';
import { useDebounce } from 'use-debounce';
import { snackbarStore } from '../../../../stores';
import { Box, CircularProgress } from '@mui/material';
import { PostMessageService } from 'services';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import SearchInput from 'pages/event/renewalWrite/component/SearchInput';
import SearchActiveList from '../component/SearchActiveList';
import { BaseNameTag2 } from 'components/nameTag/BaseNameTag';
import { useTempSave } from 'hooks/useTempSave.hook';
import { useNavigate, useParams } from 'react-router-dom';
import imgCoin from '../../../../assets/images/pages/event/img_coin.png';
import { useInfiniteQuery, useMutation } from '@tanstack/react-query';
import { SearchService } from 'services/searchService';
import { InfiniteScroll } from 'components';
import React from 'react';
import { usePostMessage } from 'hooks';

const PageContent = styled('div')`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const SearchSectionContainer = styled('div')`
  position: sticky;
  top: 0;
  background-color: white;
  z-index: 10;
  padding-bottom: 10px;
`;

const SearchInputWrapper = styled('div')`
  padding: 0 20px;
`;

const SuggestionAndResultContainer = styled('div')`
  margin-top: 8px;
  padding: 0 20px;
`;

interface ResultsContainerProps {
  hasSelectedKeywords: boolean;
}

const ResultsContainer = styled('div')<ResultsContainerProps>`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 10px 20px;
  height: calc(100vh - ${({ hasSelectedKeywords }) => (hasSelectedKeywords ? '300px' : '240px')});
`;

const ResultItemCheckbox = styled(EventUCheckbox)`
  margin-left: auto;
  margin-right: 0;
  flex-shrink: 0;
  > span {
    padding: 0;
  }
`;

const ResultItem = styled('div')`
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 8px;
  background-color: white;
  cursor: pointer;
  padding: 10px 0;
`;

const SelectedKeywordsContainer = styled('div')`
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
`;

const SelectedKeywordChip = styled(EventUChip)`
  flex-shrink: 0; // 칩 크기 고정
  height: auto;

  & .MuiChip-label {
    padding: 7px 4px 7px 12px !important;
  }

  & .MuiChip-deleteIcon {
    margin-left: 4px !important; // 삭제 아이콘 마진 적용
  }
`;

const ResultInfo = styled('div')`
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-width: 0;
`;

const LoadingContainer = styled(Box)`
  display: flex;
  justify-content: center;
  padding: 20px;
`;

const NoResultContainer = styled(Box)`
  display: flex;
  padding: 8px 36px 0;
`;

const FlexGrowWrapper = styled('div')`
  flex: 1;
  min-width: 0;
  overflow: hidden;
`;

const TruncatedText = styled(EventUTypography)`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const MAX_KEYWORD_SELECTION = 5;
const msgService = new PostMessageService();

// const step3Fields: (keyof Event.WriteRenewal.EventWriteStep3)[] = ['keywordList'];

const EventWriteStep3 = () => {
  const webviewNavigator = useNavigate();
  const navigate = useCustomNavigate();
  const pathParams = useParams();
  const tempSave = useTempSave(msgService);
  const searchService = new SearchService();

  const { openToSnackbar } = snackbarStore();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  const eventId = Number(pathParams.eventId) || 0;
  const isNew = eventId === 0;

  const getInitialValues = (): Partial<Event.WriteRenewal.EventWriteFormValues> & {
    step?: number;
  } => {
    const data = localStorage.getItem('event-write-data');
    return data ? JSON.parse(data) : { keywordList: [] };
  };

  const initValues = useMemo(getInitialValues, []);

  const [inputText, setInputText] = useState('');
  const [debouncedInputText] = useDebounce(inputText, 300);

  const [suggestions, setSuggestions] = useState<Search.SearchKeywordResponse[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchWord, setSearchWord] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedKeywords, setSelectedKeywords] = useState<Keyword.Keyword[]>(
    initValues.keywordList || [],
  );
  const inputRef = useRef<HTMLInputElement>(null);

  const { mutateAsync: searchSuggestionsMutate, isPending: isSuggestionLoading } = useMutation<
    any,
    unknown,
    Search.SearchOptions
  >({
    mutationFn: (options: Search.SearchOptions): Promise<any> =>
      searchService.getSearchResults(options),
  });

  useEffect(() => {
    logAnalyticsEvent({ eventName: 'event_view_write_step3' });

    // if (isNew) {
    //   const currentData = getInitialValues();
    //   const { keywordList, ...rest } = currentData;
    //   const nextData: Partial<Event.WriteRenewal.EventWriteFormValues> = { ...(rest as any) };
    //
    //   if (keywordList) {
    //     nextData.keywordList = keywordList;
    //   }
    //
    //   const keysToPreserve = [
    //     'eventApplyPlatformId',
    //     'eventHost',
    //     'isGuidelineChecked',
    //     'eventNm',
    //     'eventApplyUrl',
    //     'eventImageFile',
    //     'eventImageFileId',
    //     'eventThumbnailImageFileId',
    //     'eventApplyTypeId',
    //     'eventDtRange',
    //     'eventAnnouncementDt',
    //     'keywordList',
    //   ];
    //
    //   Object.keys(currentData).forEach(key => {
    //     if (!keysToPreserve.includes(key as keyof Event.WriteRenewal.EventWriteFormValues)) {
    //       delete (nextData as any)[key];
    //     }
    //   });
    //
    //   localStorage.setItem('event-write-data', JSON.stringify(nextData));
    // }
  }, [isNew]);

  const handleInputChange = (value: string) => {
    setInputText(value);
    setShowSuggestions(true);
  };

  const getSearchResults = async (pageParam: number) => {
    const searchOptions: Search.SearchOptions = {
      index: 'keyword',
      queryType: 'word',
      resultColumn: ['category_id', 'category_nm', 'keyword_id', 'keyword_nm', 'thumbnail_img_url'],
      searchWord: searchWord.trim(),
    };
    return searchService.getInfinitySearchResults({
      ...searchOptions,
      start: pageParam === 1 ? 0 : 20 + (pageParam - 2) * 10, // 첫 페이지는 20개, 그 이후는 10개씩
      size: pageParam === 1 ? 20 : 10,
    });
  };

  const keywordSearchResults = useInfiniteQuery({
    queryKey: ['keywordSearchResultsStep3', searchWord],
    queryFn: async ({ pageParam }) => {
      await new Promise(resolve => setTimeout(resolve, 500));

      return getSearchResults(pageParam);
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) => {
      const totalCnt = lastPage.total.value;
      const totalPageLength = totalCnt <= 20 ? 1 : Math.ceil(totalCnt / 10);
      if (totalPageLength > pages.length) {
        return pages.length + 1;
      } else {
        return undefined;
      }
    },
    staleTime: 1000 * 60 * 10, // 10 minutes
    enabled: !!searchWord && !showSuggestions, // searchWord가 있고, 자동완성 목록이 보이지 않을 때만 실행
  });

  const handleKeywordSelect = (keyword: Search.SearchKeywordResponse | Keyword.Keyword) => {
    let keywordId: number;
    let keywordNm: string;
    let categoryId: number | undefined;
    let categoryNm: string | undefined;
    let thumbnailImageUrl: string | undefined;

    if ('keywordId' in keyword && 'keywordCategoryNm' in keyword) {
      keywordId = keyword.keywordId;
      keywordNm = keyword.keywordNm;
      categoryId = keyword.keywordCategoryId;
      categoryNm = keyword.keywordCategoryNm;
      thumbnailImageUrl = keyword.thumbnailImageUrl;
    } else if ('keyword_id' in keyword && 'category_nm' in keyword) {
      keywordId = keyword.keyword_id;
      keywordNm = keyword.keyword_nm;
      categoryId = keyword.category_id;
      categoryNm = keyword.category_nm;
      thumbnailImageUrl = keyword.thumbnail_img_url;
    } else {
      keywordId = 0;
      keywordNm = 'Unknown';
      return;
    }

    setSelectedKeywords(prevSelected => {
      const isSelected = prevSelected.some(sk => sk.keywordId === keywordId);

      if (isSelected) {
        return prevSelected.filter(sk => sk.keywordId !== keywordId);
      } else {
        if (prevSelected.length < MAX_KEYWORD_SELECTION) {
          const keywordToAdd: Keyword.Keyword = {
            keywordId: keywordId,
            keywordNm: keywordNm,
            keywordCategoryId: Number(categoryId),
            keywordCategoryNm: categoryNm,
            thumbnailImageUrl: thumbnailImageUrl,
            deleteYn: 'N',
          };
          console.log('Adding keyword:', keywordToAdd);
          return [...prevSelected, keywordToAdd];
        } else {
          openToSnackbar('브랜드/경품은 최대 5건까지 담을 수 있어요.');
          return prevSelected;
        }
      }
    });
  };

  const handleNextPage = () => {
    const nextData = {
      ...getInitialValues(),
      keywordList: selectedKeywords,
    };
    console.log('nextData : ', nextData);

    localStorage.setItem('event-write-data', JSON.stringify(nextData));

    if (!isNew) {
      // setStorageData();
      // return webviewNavigator(`/event/${eventId}/modify/step4`);
      return navigate(`/event/${eventId}/modify/step4`);
    }

    const viewState = JSON.parse(localStorage.getItem('event-write-view-state') || '{}');
    if (viewState.step3) {
      navigate('/event/0/write/step4');
    } else {
      viewState.step3 = true;
      localStorage.setItem('event-write-view-state', JSON.stringify(viewState));
      msgService.postMessage({
        type: 'show-animation',
        payload: { url: '/event/0/write/step4' },
      });
    }
  };

  const handleSuggestionClick = (keyword: string) => {
    setInputText(keyword);
    setSearchWord(keyword);
    setShowSuggestions(false);
    if (inputRef.current) inputRef.current.blur();
  };

  useEffect(() => {
    const trimmedDebouncedInput = debouncedInputText.trim();
    if (trimmedDebouncedInput.length > 0 && showSuggestions) {
      searchSuggestionsMutate(
        {
          index: 'keyword',
          queryType: 'word',
          resultColumn: [
            'category_id',
            'category_nm',
            'keyword_id',
            'keyword_nm',
            'thumbnail_img_url',
          ],
          searchWord: trimmedDebouncedInput,
          size: 5,
          isDedupe: true,
        },
        {
          onSuccess: (response: any) => {
            if (response && response.code === '000000' && response.result) {
              setSuggestions(
                response.result.hits.hits.map(
                  (el: { _source: Search.SearchKeywordResponse }) => el._source,
                ),
              );
            } else {
              setSuggestions([]);
            }
          },
          onError: () => {
            setSuggestions([]);
          },
        },
      );
    } else if (trimmedDebouncedInput.length === 0) {
      setSuggestions([]);
    }
  }, [debouncedInputText, searchSuggestionsMutate, showSuggestions]);

  // useEffect(() => {
  //   if (isNew && (window as any).__eventuLocationState__.keywordList?.length > 0) {
  //     setSelectedKeywords((window as any).__eventuLocationState__.keywordList);
  //   }
  // }, [isNew]);

  useEffect(() => {
    const onReceiveTempSave = async () => {
      const currentData = getInitialValues();
      const data = {
        ...(currentData as Event.WriteRenewal.EventWriteFormValues),
        keywordList: selectedKeywords,
        step: (currentData.step ?? 0) > 3 ? currentData.step : 3,
      };
      const result = await tempSave.set(data);

      if (document.activeElement instanceof HTMLElement) {
        (document.activeElement as HTMLElement).blur();
      }

      if (!!result) {
        localStorage.setItem('temp-save', JSON.stringify({ flag: true }));
        openToSnackbar('임시 저장이 완료되었어요');
      } else {
        openToSnackbar('잠시 후 다시 시도해주세요');
      }

      logAnalyticsEvent({
        eventName: 'event_click_write_draftsave',
        params: {
          step: 'step3',
        },
      });
    };

    window.addEventListener('temp-save', onReceiveTempSave);
    return () => window.removeEventListener('temp-save', onReceiveTempSave);
  }, [selectedKeywords, tempSave, openToSnackbar, logAnalyticsEvent]);

  useEffect(() => {
    if (isNew) {
      setTimeout(() => {
        if (inputRef.current) inputRef.current.focus();
      }, 100);
    }
  }, [isNew]);

  // useEffect(() => {
  //   if (!isNew) {
  //     const modifyEventDetail = sessionStorage.getItem('modify-event-detail');
  //     if (modifyEventDetail) {
  //       setSelectedKeywords(JSON.parse(modifyEventDetail).keywordList);
  //     }
  //   }
  // }, [isNew]);

  useEffect(() => {
    const onReceiveWannaGoBack = async () => {
      // if (!isNew) {
      //   msgService.postMessage({ type: 'dont-go-back', payload: null });
      //   setStorageData();
      //   webviewNavigator(-1);
      // } else if (isNew) {
      const currentData = getInitialValues();
      localStorage.setItem(
        'event-write-data',
        JSON.stringify({ ...currentData, keywordList: selectedKeywords }),
      );
      // }
    };
    window.addEventListener('wanna-go-back', onReceiveWannaGoBack);
    return () => window.removeEventListener('wanna-go-back', onReceiveWannaGoBack);
  }, [isNew, msgService, webviewNavigator, selectedKeywords]);

  // const setStorageData = () => {
  //   const sessionState = sessionStorage.getItem('modify-event-detail');
  //   if (sessionState) {
  //     sessionStorage.setItem(
  //       'modify-event-detail',
  //       JSON.stringify({
  //         ...JSON.parse(sessionState),
  //         keywordList: selectedKeywords,
  //       }),
  //     );
  //   }
  // };

  const renderButton = () => {
    return isNew ? (
      <EventUBtn
        buttontype="primaryFilled"
        onClick={handleNextPage}
        fullWidth
        disabled={selectedKeywords.length === 0}>
        브랜드/경품{' '}
        {selectedKeywords.length > 0 ? (
          <EventUTypography typographyKey="body1B" colorKey="brandYellow">
            {selectedKeywords.length}건
          </EventUTypography>
        ) : (
          '0건'
        )}{' '}
        담기
      </EventUBtn>
    ) : (
      <>
        <EventUBtn
          buttontype="primaryFilled2"
          fullWidth
          onClick={() => {
            // setStorageData();
            // webviewNavigator(-1);
            navigate(-1);
          }}>
          이전
        </EventUBtn>
        <EventUBtn
          buttontype="primaryFilled"
          onClick={handleNextPage}
          fullWidth
          disabled={selectedKeywords.length === 0}>
          다음
        </EventUBtn>
      </>
    );
  };

  return (
    <>
      <TitleContainer>
        <EventUTypography typographyKey="subHeadingB">이벤트 당첨 시 받을 수 있는</EventUTypography>
        <ChipTextWrap>
          <EventUTypography typographyKey="subHeadingB" colorKey="brand50">
            브랜드/경품
          </EventUTypography>
          <EventUTypography typographyKey="subHeadingB" inline>
            을 골라주세요
          </EventUTypography>
          <EventUChip
            chiptype="outlinedPoint"
            label={
              <LabelWrap>
                <img src={imgCoin} alt="" width={18} />
                +30P
              </LabelWrap>
            }
          />
        </ChipTextWrap>
      </TitleContainer>

      <PageContent>
        <SearchSectionContainer ref={containerRef}>
          <SearchInputWrapper>
            <SearchInput
              placeholder="검색"
              value={inputText}
              onChange={e => handleInputChange(e.target.value)}
              iconClick={() => {
                const trimmedInput = inputText.trim();
                if (trimmedInput) {
                  handleSuggestionClick(trimmedInput);
                }
              }}
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  const trimmedInput = inputText.trim();
                  if (trimmedInput) {
                    handleSuggestionClick(trimmedInput);
                  }
                }
              }}
              onFocus={() => {
                setShowSuggestions(true);
                if (inputText && suggestions.length === 0) {
                  searchSuggestionsMutate(
                    {
                      index: 'keyword',
                      queryType: 'word',
                      resultColumn: [
                        'category_id',
                        'category_nm',
                        'keyword_id',
                        'keyword_nm',
                        'thumbnail_img_url',
                      ],
                      searchWord: inputText.trim(),
                      size: 5,
                      isDedupe: true,
                    },
                    {
                      onSuccess: (response: any) => {
                        if (response && response.code === '000000' && response.result) {
                          setSuggestions(
                            response.result.hits.hits.map(
                              (el: { _source: Search.SearchKeywordResponse }) => el._source,
                            ),
                          );
                        }
                      },
                    },
                  );
                }
              }}
              ref={inputRef}
            />
          </SearchInputWrapper>

          {showSuggestions && inputText.trim() && (
            <SuggestionAndResultContainer>
              {/* 1. 로딩 중이고, 기존 추천 단어가 없을 때 (초기 로딩) */}
              {isSuggestionLoading && suggestions.length === 0 && (
                <LoadingContainer>
                  <CircularProgress size={20} />
                </LoadingContainer>
              )}

              {/* 2. 추천 단어가 있을 때 (로딩 중이더라도 이전/업데이트된 결과 표시) */}
              {suggestions.length > 0 && (
                <SearchActiveList
                  matchKeywords={suggestions}
                  isShow={true}
                  onKeywordClick={handleSuggestionClick}
                  inputText={inputText}
                />
              )}

              {/* 3. 로딩이 끝났고, 입력값이 있는데, 추천 단어가 없을 때 */}
              {/* {!isSuggestionLoading &&
                suggestions.length === 0 &&
                debouncedInputText.trim().length > 0 && (
                  <NoResultContainer>
                    <EventUTypography typographyKey="body2" colorKey="black40">
                      추천 검색어가 없어요
                    </EventUTypography>
                  </NoResultContainer>
                )}*/}
            </SuggestionAndResultContainer>
          )}

          {!showSuggestions && (
            <>
              {keywordSearchResults.isLoading && !keywordSearchResults.isFetchingNextPage && (
                <LoadingContainer>
                  <CircularProgress size={30} />
                </LoadingContainer>
              )}

              {!keywordSearchResults.isLoading &&
                !keywordSearchResults.isFetchingNextPage &&
                searchWord &&
                (!keywordSearchResults.data ||
                  keywordSearchResults.data.pages.every(page => page.hits.length === 0)) && (
                  <NoResultContainer>
                    <EventUTypography typographyKey="body2" colorKey="black40">
                      검색 결과가 없어요
                    </EventUTypography>
                  </NoResultContainer>
                )}
            </>
          )}
        </SearchSectionContainer>
      </PageContent>

      {!showSuggestions &&
      keywordSearchResults.data?.pages &&
      keywordSearchResults.data.pages.some(page => page.hits.length > 0) ? (
        <ResultsContainer hasSelectedKeywords={selectedKeywords.length > 0}>
          <InfiniteScroll useInfiniteQueryResult={keywordSearchResults}>
            {keywordSearchResults.data?.pages.map(
              (
                group: { hits: Array<{ _source: Search.SearchKeywordResponse }> },
                pageIndex: number,
              ) => (
                <React.Fragment key={`page-${pageIndex}`}>
                  {group.hits.map((el: { _source: Search.SearchKeywordResponse }) => {
                    const keywordItem = el._source;
                    const isChecked = selectedKeywords.some(
                      sk => sk.keywordId === keywordItem.keyword_id,
                    );
                    const keywordForSelect: Keyword.Keyword = {
                      keywordCategoryId: keywordItem.category_id,
                      keywordCategoryNm: keywordItem.category_nm,
                      keywordId: keywordItem.keyword_id,
                      keywordNm: keywordItem.keyword_nm,
                      thumbnailImageUrl: keywordItem.thumbnail_img_url,
                      deleteYn: 'N',
                    };
                    return (
                      <ResultItem
                        key={`result-${keywordItem.keyword_id}`}
                        onClick={() => handleKeywordSelect(keywordForSelect as any)}>
                        <FlexGrowWrapper>
                          <BaseNameTag2 imageUrl={keywordItem.thumbnail_img_url || undefined}>
                            <ResultInfo>
                              <EventUTypography typographyKey="body2" colorKey="black50">
                                {keywordItem.category_nm}
                              </EventUTypography>
                              <TruncatedText typographyKey="subHeadingB">
                                {keywordItem.keyword_nm}
                              </TruncatedText>
                            </ResultInfo>
                          </BaseNameTag2>
                        </FlexGrowWrapper>
                        <ResultItemCheckbox
                          checked={isChecked}
                          label={''}
                          sx={{ marginLeft: 'auto' }}
                        />
                      </ResultItem>
                    );
                  })}
                </React.Fragment>
              ),
            )}
          </InfiniteScroll>
          {/*{keywordSearchResults.isFetchingNextPage && (*/}
          {/*  <LoadingContainer>*/}
          {/*    <CircularProgress size={30} />*/}
          {/*  </LoadingContainer>*/}
          {/*)}*/}
        </ResultsContainer>
      ) : null}

      {/* 선택된 키워드 목록 */}
      {/*!keywordSearchResults.isLoading &&
        !keywordSearchResults.isFetchingNextPage &&*/}
      {selectedKeywords.length > 0 && (
        <SelectedKeywordsContainer>
          {selectedKeywords.map((keyword: Keyword.Keyword) => (
            <SelectedKeywordChip
              key={`selected-${keyword.keywordId}`}
              label={
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                  <EventUTypography typographyKey="body3M">{keyword.keywordNm}</EventUTypography>
                  <EventUTypography typographyKey="description">
                    {keyword.keywordCategoryNm}
                  </EventUTypography>
                </div>
              }
              chiptype="filled3"
              onDelete={() => handleKeywordSelect(keyword)}
            />
          ))}
        </SelectedKeywordsContainer>
      )}

      <StepProgressBar variant="determinate" value={75} />
      <FooterContainer>{renderButton()}</FooterContainer>
    </>
  );
};

export default EventWriteStep3;
