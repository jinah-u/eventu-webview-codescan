import EventUTypography from '../../../../components/typography/EventUTypography';
import {
  ChipTextWrap,
  FooterContainer,
  LabelWrap,
  Step3,
  StepProgressBar,
  TitleContainer,
} from '../event.write.style';
import { EventUBtn } from '../../../../components';
import EventUChip from '../../../../components/chips/EventUChip';
import { Keyword, Search } from 'types';
import { CircularProgress } from '@mui/material';
import SearchInput from 'pages/event/renewalWrite/component/SearchInput';
import SearchActiveList from '../component/SearchActiveList';
import { BaseNameTag2 } from 'components/nameTag/BaseNameTag';
import imgCoin from '../../../../assets/images/pages/event/img_coin.png';
import { InfiniteScroll } from 'components';
import React from 'react';
import useEventWriteStep3 from '../hook/useEventWriteStep3';

const EventWriteStep3 = () => {
  const {
    isNew,
    handleNextPage,
    selectedKeywords,
    navigate,
    containerRef,
    inputText,
    handleInputChange,
    handleKeywordSelect,
    handleSuggestionClick,
    setShowSuggestions,
    showSuggestions,
    suggestions,
    searchSuggestionsMutate,
    setSuggestions,
    inputRef,
    isSuggestionLoading,
    keywordSearchResults,
    searchWord,
  } = useEventWriteStep3();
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

      <Step3.PageContent>
        <Step3.SearchSectionContainer ref={containerRef}>
          <Step3.SearchInputWrapper>
            <SearchInput
              placeholder="검색"
              value={inputText}
              onChange={e => handleInputChange(e.target.value)}
              iconClick={() => handleSuggestionClick(inputText)}
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleSuggestionClick(inputText);
                }
              }}
              onBlur={() => {
                setTimeout(() => {
                  setShowSuggestions(false);
                }, 150);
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
          </Step3.SearchInputWrapper>

          {showSuggestions && inputText.trim() && (
            <Step3.SuggestionAndResultContainer>
              {/* 1. 로딩 중이고, 기존 추천 단어가 없을 때 (초기 로딩) */}
              {isSuggestionLoading && suggestions.length === 0 && (
                <Step3.LoadingContainer>
                  <CircularProgress size={20} />
                </Step3.LoadingContainer>
              )}

              {/* 2. 추천 단어가 있을 때 (로딩 중이더라도 이전/업데이트된 결과 표시) */}
              {suggestions.length > 0 && (
                <>
                  <SearchActiveList
                    matchKeywords={suggestions}
                    isShow={true}
                    onKeywordClick={handleSuggestionClick}
                    inputText={inputText}
                  />
                </>
              )}
            </Step3.SuggestionAndResultContainer>
          )}

          {!showSuggestions && (
            <>
              {keywordSearchResults.isLoading && !keywordSearchResults.isFetchingNextPage && (
                <Step3.LoadingContainer>
                  <CircularProgress size={30} />
                </Step3.LoadingContainer>
              )}

              {!keywordSearchResults.isLoading &&
                !keywordSearchResults.isFetchingNextPage &&
                searchWord &&
                (!keywordSearchResults.data ||
                  keywordSearchResults.data.pages.every(page => page.hits.length === 0)) && (
                  <Step3.NoResultContainer>
                    <EventUTypography typographyKey="body2" colorKey="black40">
                      검색 결과가 없어요
                    </EventUTypography>
                  </Step3.NoResultContainer>
                )}
            </>
          )}
        </Step3.SearchSectionContainer>
      </Step3.PageContent>

      {!showSuggestions &&
      keywordSearchResults.data?.pages &&
      keywordSearchResults.data.pages.some(page => page.hits.length > 0) ? (
        <Step3.ResultsContainer hasSelectedKeywords={selectedKeywords.length > 0}>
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
                      <Step3.ResultItem
                        key={`result-${keywordItem.keyword_id}`}
                        onClick={() => handleKeywordSelect(keywordForSelect as any)}>
                        <Step3.FlexGrowWrapper>
                          <BaseNameTag2 imageUrl={keywordItem.thumbnail_img_url || undefined}>
                            <Step3.ResultInfo>
                              <EventUTypography typographyKey="body2" colorKey="black50">
                                {keywordItem.category_nm}
                              </EventUTypography>
                              <Step3.TruncatedText typographyKey="subHeadingB">
                                {keywordItem.keyword_nm}
                              </Step3.TruncatedText>
                            </Step3.ResultInfo>
                          </BaseNameTag2>
                        </Step3.FlexGrowWrapper>
                        <Step3.ResultItemCheckbox
                          checked={isChecked}
                          label={''}
                          sx={{ marginLeft: 'auto' }}
                        />
                      </Step3.ResultItem>
                    );
                  })}
                </React.Fragment>
              ),
            )}
          </InfiniteScroll>
        </Step3.ResultsContainer>
      ) : null}

      {selectedKeywords.length > 0 && (
        <Step3.SelectedKeywordsContainer>
          {selectedKeywords.map((keyword: Keyword.Keyword) => (
            <Step3.SelectedKeywordChip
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
        </Step3.SelectedKeywordsContainer>
      )}

      <StepProgressBar variant="determinate" value={75} />
      <FooterContainer>{renderButton()}</FooterContainer>
    </>
  );
};

export default EventWriteStep3;
