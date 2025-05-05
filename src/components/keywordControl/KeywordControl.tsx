import { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import KeywordAddButton from './component/KeywordAddButton';
import KeywordCandidateList from './component/KeywordCandidateList';
import KeywordInput from './component/KeywordInput';
import KeywordInputCompleted from './component/KeywordInputCompleted';
import * as S from './KeywordControl.style';
import { eventStore } from 'stores';
import useSearchQuery from 'queries/useSearchQuery';
import { getSearchOption, getTopKeywordList, isKeywordEquals } from './helper';
import { debounce } from '@mui/material';
import { parserUtils } from 'utils';
import { Search, Keyword } from 'types';
import { KeywordControlValue } from 'pages/event/renewalWrite/schema';

const KEYWORD_LIST_MAX_SIZE = 5;
const SEARCH_DEBOUNCE_INTERVAL = 500;

interface KeywordControlProps {
  value: KeywordControlValue;
  onChange?: (value: KeywordControlValue) => any;
  onBlur?: () => any;
  onClick?: () => any;
  isKeywordListError?: boolean;
  isCandidateListError?: boolean;
  isInputError?: boolean;
}

const KeywordControl = forwardRef<HTMLDivElement, KeywordControlProps>(
  (
    { value, onChange, onClick, onBlur, isKeywordListError, isCandidateListError, isInputError },
    forwardedRef,
  ) => {
    // 키워드 목록
    const [keywordList, setKeywordList] = useState<Keyword.Keyword[]>(value.keywordList);
    // 선택된 후보 키워드
    const [candidate, setCandidate] = useState<Keyword.Keyword>();
    // 후보 키워드 목록
    const [candidateList, setCandidateList] = useState<Keyword.Keyword[]>([]);
    const [inputValue, setInputValue] = useState<string>('');
    const [isInputShow, setIsInputShow] = useState<boolean>(keywordList.length === 0);

    const keywordListContainerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const { mutateAsync: _search } = useSearchQuery.useGetSearchResultQuery();

    // 카테고리 리스트 조회
    const { keywordCategories } = eventStore();
    const etcCategory = keywordCategories.find(el => el.keywordCategoryId === 1)!;

    /**
     * 검색
     */
    const doSearch = useMemo(
      () =>
        debounce(async (searchWord: string) => {
          const searchOption = getSearchOption(searchWord);
          const result = await _search(searchOption);
          const resultList: Keyword.Keyword[] = result.result.hits.hits
            .map((el: any) => el._source)
            .map((el: Search.SearchKeywordResponse) => ({
              keywordCategoryId: el.category_id,
              keywordCategoryNm: el.category_nm,
              keywordNm: el.keyword_nm,
            }))
            .filter((k: Keyword.Keyword) => k.keywordCategoryId !== etcCategory.keywordCategoryId);

          let newCandidateList =
            resultList.length > 0
              ? // 검색 결과가 있는 경우, 카테고리별 최상단 키워드를 가져옴
                [
                  ...getTopKeywordList(resultList),
                  {
                    keywordCategoryId: etcCategory.keywordCategoryId,
                    keywordCategoryNm: etcCategory.keywordCategoryNm,
                    keywordNm: searchWord,
                  },
                ]
              : // 검색 결과가 없는 경우, 전체 카테고리를 보여줌
                keywordCategories.map(category => ({
                  keywordCategoryId: category.keywordCategoryId,
                  keywordCategoryNm: category.keywordCategoryNm,
                  keywordNm: searchWord,
                }));

          setCandidateList(newCandidateList);
        }, SEARCH_DEBOUNCE_INTERVAL),
      [_search, etcCategory, keywordCategories],
    );

    /**
     * 스크롤
     */
    const doScroll = () => {
      const container = keywordListContainerRef.current;
      container &&
        container.scrollTo({
          left: container.scrollWidth,
          top: 0,
          behavior: 'smooth',
        });
    };

    /**
     * 신규 키워드 추가
     */
    const addKeyword = useCallback(
      (newKeyword: Keyword.Keyword) => {
        const idx = keywordList.findIndex(keyword => isKeywordEquals(keyword, newKeyword));
        const newList =
          idx === -1
            ? [...keywordList, newKeyword]
            : // 목록에 있던 키워드이면, 맨 뒤로 보냄
              [
                ...keywordList.slice(0, idx),
                ...keywordList.slice(idx + 1, keywordList.length),
                newKeyword,
              ];
        setKeywordList(newList);
        setInputValue('');
        setCandidate(undefined);
        setCandidateList([]);
        setIsInputShow(false);
      },
      [keywordList],
    );

    /**
     * 기존 키워드 삭제
     */
    const deleteKeyword = useCallback(
      (keywordWillDelete: Keyword.Keyword) => {
        const newList = keywordList.filter(keyword => !isKeywordEquals(keyword, keywordWillDelete));
        setKeywordList(newList);
      },
      [keywordList],
    );

    /**
     * 후보 목록 중 후보가 선택되었을 때
     */
    useEffect(() => {
      if (!candidate) return;
      // 기타 카테고리를 선택한 경우
      if (candidate.keywordCategoryId === etcCategory.keywordCategoryId) {
        // 후보 리스트를 '기타'만 남김
        setCandidateList([candidate]);
        // 입력에 포커스를 주고 추가 입력받음
        inputRef.current?.focus();
        return;
      }

      addKeyword(candidate);
    }, [candidate, addKeyword, etcCategory]);

    /**
     * 입력 또는 candidateList 값이 변경될 때
     */
    useEffect(() => {
      if (inputValue.length < 2) {
        candidateList.length > 0 && setCandidateList([]);
        setCandidate(undefined);
      }
    }, [inputValue, candidateList]);

    /**
     * 키워드 목록이 변경되었을 때
     */
    useEffect(() => {
      keywordList.length === KEYWORD_LIST_MAX_SIZE && setIsInputShow(false);
      keywordList.length === 0 && setIsInputShow(true);
      doScroll();
    }, [keywordList]);

    useEffect(() => {
      if (onChange) {
        if (
          JSON.stringify(value) !==
          JSON.stringify({ keywordList, candidateList, candidate, inputValue })
        ) {
          onChange({ keywordList, candidateList, candidate, inputValue });
        }
      }
    }, [keywordList, candidateList, candidate, inputValue, onBlur, onChange, value]);

    /**
     * input의 show 상태가 변경되었을 때
     */
    useEffect(() => {
      doScroll();
    }, [isInputShow]);

    /**
     * handlers
     */
    const handleClickDelete = (keyword: Keyword.Keyword) => {
      deleteKeyword(keyword);
    };
    const handleClickAddButton = () => {
      setIsInputShow(true);
    };
    const handleClickCandidate = (candidate: Keyword.Keyword) => {
      setCandidate(candidate);
    };
    const handleChangeInput = (ev: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = parserUtils.trimSpaces(ev.target.value);
      setInputValue(newValue);

      // 2글자 미만은 검색 불가능
      if (!newValue || newValue.length < 2) {
        return;
      }

      // 선택된 후보가 있으면 검색 불가능
      if (candidate) {
        return;
      }

      doSearch(newValue);
    };
    const handleBlurInput = () => {
      if (!candidate) return;

      addKeyword({
        keywordCategoryId: etcCategory.keywordCategoryId,
        keywordCategoryNm: etcCategory.keywordCategoryNm,
        keywordNm: inputValue,
      });
    };

    const isAddButtonShow = keywordList.length + (isInputShow ? 1 : 0) < KEYWORD_LIST_MAX_SIZE;

    return (
      <S.Container ref={forwardedRef} tabIndex={0} onClick={onClick}>
        <S.KeywordListContainer ref={keywordListContainerRef}>
          {keywordList.map(k => (
            <KeywordInputCompleted
              key={`${k.keywordNm}${k.keywordCategoryId}`}
              keyword={k}
              error={isKeywordListError}
              onClickDelete={handleClickDelete}
            />
          ))}
          {isInputShow && (
            <KeywordInput
              value={inputValue}
              placeholder="경품 작성"
              ref={inputRef}
              onChange={handleChangeInput}
              onBlur={handleBlurInput}
              error={isInputError}
              maxLength={30}
            />
          )}
          {isAddButtonShow && <KeywordAddButton onClick={handleClickAddButton} />}
        </S.KeywordListContainer>
        {candidateList.length > 0 && (
          <KeywordCandidateList
            list={candidateList}
            error={isCandidateListError}
            onChange={handleClickCandidate}
          />
        )}
      </S.Container>
    );
  },
);

export default KeywordControl;
