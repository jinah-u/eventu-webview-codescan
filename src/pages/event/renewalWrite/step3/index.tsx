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
import useSearchQuery from '../../../../queries/useSearchQuery';
import { Keyword, Search } from '../../../../types';
import { useDebounce } from 'use-debounce';
import { snackbarStore } from '../../../../stores';
import { Box, CircularProgress } from '@mui/material';
import { PostMessageService } from 'services';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import SearchInput from 'pages/event/renewalWrite/component/SearchInput';
import SearchActiveList from '../component/SearchActiveList';
import { BaseNameTag2 } from 'components/nameTag/BaseNameTag';
import { useTempSave } from 'hooks/useTempSave.hook';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import imgCoin from '../../../../assets/images/pages/event/img_coin.png';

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

const EventWriteStep3 = () => {
  const webviewNavigator = useNavigate();
  const navigate = useCustomNavigate();
  const pathParams = useParams();
  const initValues = useMemo(() => (window as any).__eventuLocationState__ || {}, []);
  const tempSave = useTempSave(msgService);
  const [searchParams] = useSearchParams();

  const { mutateAsync: searchKeywordsMutate, isPending: isMainSearchLoading } =
    useSearchQuery.useGetSearchResultQuery();

  const { openToSnackbar } = snackbarStore();

  const [inputText, setInputText] = useState('');
  const [debouncedInputText] = useDebounce(inputText, 300);

  const [searchResults, setSearchResults] = useState<Search.SearchKeywordResponse[]>([]);
  const [suggestions, setSuggestions] = useState<Search.SearchKeywordResponse[]>([]);
  const [isSuggestionLoading, setIsSuggestionLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchWord, setSearchWord] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedKeywords, setSelectedKeywords] = useState<Keyword.Keyword[]>(
    initValues.keywordList || initValues.keyword?.keywordList || [],
  );
  const inputRef = useRef<HTMLInputElement>();

  const eventId = Number(pathParams.eventId) || 0;
  const isNew = eventId === 0;

  const handleInputChange = (value: string) => {
    setInputText(value);
    setShowSuggestions(true);
  };

  const handleKeywordSelect = (keyword: Search.SearchKeywordResponse | Keyword.Keyword) => {
    let keywordId: number;
    let keywordNm: string;
    let categoryId: number | undefined;
    let categoryNm: string | undefined;
    let thumbnailImageUrl: string | undefined;

    // Keyword.Keyword 타입인지 먼저 확인
    if ('keywordId' in keyword && 'keywordCategoryNm' in keyword) {
      keywordId = keyword.keywordId;
      keywordNm = keyword.keywordNm;
      categoryId = keyword.keywordCategoryId;
      categoryNm = keyword.keywordCategoryNm;
      thumbnailImageUrl = keyword.thumbnailImageUrl;
    }
    // Search.SearchKeywordResponse 타입으로 간주 (더 구체적인 속성 확인 추가 가능)
    else if ('keyword_id' in keyword && 'category_nm' in keyword) {
      keywordId = keyword.keyword_id;
      keywordNm = keyword.keyword_nm;
      categoryId = keyword.category_id;
      categoryNm = keyword.category_nm;
      thumbnailImageUrl = keyword.thumbnail_img_url;
    } else {
      keywordId = 0; // 임시
      keywordNm = 'Unknown'; // 임시
      // ... 나머지 속성도 기본값 할당
      return; // 함수 종료 또는 다른 처리
    }

    setSelectedKeywords(prevSelected => {
      const isSelected = prevSelected.some(sk => sk.keywordId === keywordId);

      if (isSelected) {
        // 이미 선택된 경우: 제거
        return prevSelected.filter(sk => sk.keywordId !== keywordId);
      } else {
        // 새로 선택하는 경우
        if (prevSelected.length < MAX_KEYWORD_SELECTION) {
          const keywordToAdd: Keyword.Keyword = {
            keywordId: keywordId,
            keywordNm: keywordNm,
            keywordCategoryId: Number(categoryId), // categoryId는 number | undefined 타입이므로 그대로 사용
            keywordCategoryNm: categoryNm, // categoryNm은 string | undefined 타입이므로 그대로 사용
            thumbnailImageUrl: thumbnailImageUrl, // thumbnailImageUrl은 string | undefined 타입이므로 그대로 사용
            deleteYn: 'N',
          };
          // 추가 전에 categoryNm 값 확인 (디버깅용)
          console.log('Adding keyword:', keywordToAdd);
          return [...prevSelected, keywordToAdd];
        } else {
          openToSnackbar('브랜드/경품은 최대 5건까지 담을 수 있어요.');
          // alert(`경품은 최대 ${MAX_KEYWORD_SELECTION}개까지 선택할 수 있어요.`);
          return prevSelected;
        }
      }
    });
  };

  const handleNextPage = () => {
    const step3Animation = sessionStorage.getItem('step3-animation');
    if (!isNew) {
      setStorageData();
      return webviewNavigator(
        `/event/${eventId}/modify/step4?initValues=${searchParams.get('initValues')}`,
      );
    }

    if (step3Animation || initValues.step > 3) {
      navigate('/event/0/write/step4', {
        state: { ...(window as any).__eventuLocationState__, keywordList: selectedKeywords },
      });
    } else {
      sessionStorage.setItem('step3-animation', 'true');
      msgService.postMessage({
        type: 'show-animation',
        payload: {
          url: '/event/0/write/step4',
          state: {
            ...(window as any).__eventuLocationState__,
            keywordList: selectedKeywords,
          },
        },
      });
    }
  };

  const handleSuggestionClick = (keyword: string) => {
    setInputText(keyword);
    setSearchWord(keyword);
    setShowSuggestions(false);
    inputRef.current.blur();
  };

  useEffect(() => {
    const trimmedInput = inputText.trim();
    if (trimmedInput.length > 0) {
      setIsSuggestionLoading(true);
      searchKeywordsMutate(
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
          searchWord: trimmedInput,
          size: 5,
          isDedupe: true,
        },
        {
          onSuccess: response => {
            if (response && response.code === '000000') {
              setSuggestions(
                response.result.hits.hits.map(
                  (el: any) => el._source,
                ) as Search.SearchKeywordResponse[],
              );
            } else {
              setSuggestions([]);
            }
          },
          onError: () => {
            setSuggestions([]);
          },
          onSettled: () => {
            setIsSuggestionLoading(false);
          },
        },
      );
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [debouncedInputText, inputText, searchKeywordsMutate]);

  useEffect(() => {
    console.log('useEffect debouncedInputText', debouncedInputText);
    console.log('useEffect searchWord', searchWord);
    if (debouncedInputText.trim().length > 0 && searchWord.length !== 0) {
      setSearchResults([]);
      searchKeywordsMutate(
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
          searchWord: searchWord.trim(),
          size: 10,
          isDedupe: true,
        },
        {
          onSuccess: response => {
            if (response && response.code === '000000') {
              console.log('response', response);
              setSearchResults(
                response.result.hits.hits.map(
                  (el: any) => el._source,
                ) as Search.SearchKeywordResponse[],
              );
            } else {
              setSearchResults([]);
            }
          },
          onError: () => {
            setSearchResults([]);
          },
        },
      );
    } else if (!showSuggestions) {
      setSearchResults([]);
    }
  }, [searchKeywordsMutate, showSuggestions, searchWord]);

  useEffect(() => {
    if (isNew && (window as any).__eventuLocationState__.keyword?.length > 0) {
      setSelectedKeywords((window as any).__eventuLocationState__.keyword);
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // 임시 저장
  useEffect(() => {
    const onReceiveTempSave = async () => {
      delete initValues.keyword;
      const data = {
        ...initValues,
        keyword: selectedKeywords as Keyword.Keyword,
        step: initValues.step > 3 ? initValues.step : 3,
      };
      const result = await tempSave.set(data);
      (window as any).__eventuLocationState__.keyword = selectedKeywords;

      // 현재 포커스된 요소에서 포커스 아웃 처리
      if (document.activeElement instanceof HTMLElement) {
        (document.activeElement as HTMLElement).blur();
      }

      if (!!result) {
        localStorage.setItem('temp-save-flag', 'true');
        openToSnackbar('임시 저장이 완료되었어요');
        // setIsModified(false);
      } else {
        openToSnackbar('잠시 후 다시 시도해주세요');
      }
    };

    window.addEventListener('temp-save', onReceiveTempSave);
    return () => window.removeEventListener('temp-save', onReceiveTempSave);
  }, [selectedKeywords, tempSave, openToSnackbar]);

  useEffect(() => {
    if (isNew) {
      setTimeout(() => {
        inputRef.current.focus();
      }, 100);
    }
  }, []);

  useEffect(() => {
    if (!isNew) {
      const modifyEventDetail = sessionStorage.getItem('modify-event-detail');
      if (modifyEventDetail) {
        setSelectedKeywords(JSON.parse(modifyEventDetail).keywordList);
      }
    }
  }, [isNew]);

  useEffect(() => {
    const onReceiveWannaGoBack = async () => {
      if (!isNew) {
        msgService.postMessage({ type: 'dont-go-back', payload: null });
        setStorageData();
        webviewNavigator(-1);
      }
    };
    window.addEventListener('wanna-go-back', onReceiveWannaGoBack);
    return () => window.removeEventListener('wanna-go-back', onReceiveWannaGoBack);
  }, [isNew, msgService]);

  const setStorageData = () => {
    const sessionState = sessionStorage.getItem('modify-event-detail');

    sessionStorage.setItem(
      'modify-event-detail',
      JSON.stringify({
        ...JSON.parse(sessionState),
        keywordList: selectedKeywords,
      }),
    );
  };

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
            setStorageData();
            webviewNavigator(-1);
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
          <EventUTypography typographyKey="subHeadingB">브랜드/경품</EventUTypography>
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
              iconClick={() => handleSuggestionClick(inputText)}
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
                inputText && setSuggestions(prev => (prev.length > 0 ? prev : []));
              }}
              ref={inputRef}
            />
          </SearchInputWrapper>

          {showSuggestions && inputText && (
            <SuggestionAndResultContainer>
              {isSuggestionLoading && (
                <LoadingContainer>
                  <CircularProgress size={20} />
                </LoadingContainer>
              )}
              {!isSuggestionLoading && suggestions.length > 0 && (
                <SearchActiveList
                  matchKeywords={suggestions}
                  isShow={true}
                  onKeywordClick={handleSuggestionClick}
                  inputText={inputText}
                />
              )}
            </SuggestionAndResultContainer>
          )}

          {!showSuggestions && (
            <>
              {isMainSearchLoading && (
                <LoadingContainer>
                  <CircularProgress size={30} />
                </LoadingContainer>
              )}

              {!isMainSearchLoading && searchWord && searchResults.length === 0 && (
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

      {!showSuggestions && searchResults.length > 0 && (
        <ResultsContainer hasSelectedKeywords={selectedKeywords.length > 0}>
          {searchResults.map(keyword => {
            const isChecked = selectedKeywords.some(sk => sk.keywordId === keyword.keyword_id);
            const keywordForSelect: Keyword.Keyword = {
              keywordCategoryId: keyword.category_id,
              keywordCategoryNm: keyword.category_nm,
              keywordId: keyword.keyword_id,
              keywordNm: keyword.keyword_nm,
              thumbnailImageUrl: keyword.thumbnail_img_url,
              deleteYn: 'N',
            };
            return (
              <ResultItem
                key={`result-${keyword.keyword_id}`}
                onClick={() => handleKeywordSelect(keywordForSelect as any)}>
                <FlexGrowWrapper>
                  <BaseNameTag2 imageUrl={keyword.thumbnail_img_url || undefined}>
                    <ResultInfo>
                      <EventUTypography typographyKey="body2" colorKey="black50">
                        {keyword.category_nm}
                      </EventUTypography>
                      <TruncatedText typographyKey="subHeadingB">
                        {keyword.keyword_nm}
                      </TruncatedText>
                    </ResultInfo>
                  </BaseNameTag2>
                </FlexGrowWrapper>
                <ResultItemCheckbox checked={isChecked} label={''} sx={{ marginLeft: 'auto' }} />
              </ResultItem>
            );
          })}
        </ResultsContainer>
      )}

      {/* 선택된 키워드 목록 */}
      {!isMainSearchLoading && selectedKeywords.length > 0 && (
        <SelectedKeywordsContainer>
          {selectedKeywords.map(keyword => (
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
