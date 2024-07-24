import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { debounce, styled } from '@mui/material';
import { eventStore } from 'stores';
import { getTopKeywordList, getSearchOption, isKeywordEquals } from './helper';
import useSearchQuery from 'queries/useSearchQuery';
import KeywordCandidateList from './component/KeywordCandidateList';
import KeywordInputCompleted from './component/KeywordInputCompleted';
import KeywordInput from './component/KeywordInput';
import KeywordAddButton from './component/KeywordAddButton';
import { parserUtils } from 'utils';

/**
 * constants
 */
const KEYWORD_LIST_MAX_SIZE = 5;
const SEARCH_DEBOUNCE_INTERVAL = 500;

/**
 * styles
 */
const Container = styled('div')`
  white-space: nowrap;
  overflow-x: scroll;
  &::-webkit-scrollbar {
    display: none;
  }
`;
const KeywordListContainer = styled('div')`
  display: flex;
  gap: 12px;
  white-space: nowrap;
  overflow-x: scroll;
  &::-webkit-scrollbar {
    display: none;
  }
`;

interface KeywordControlProps {
  value: Keyword.Keyword[];
  onChange?: (v: Keyword.Keyword[]) => any;
  onBlur?: () => any;
  error?: boolean;
}

const KeywordControl = forwardRef<HTMLDivElement, KeywordControlProps>(
  ({ value, onChange, onBlur, error }, forwardedRef) => {
    const [keywordList, setKeywordList] = useState<Keyword.Keyword[]>(value);

    const [candidate, setCandidate] = useState<Keyword.Keyword>();
    const [candidateList, setCandidateList] = useState<Keyword.Keyword[]>([]);

    const [inputValue, setInputValue] = useState<string>('');
    const [isInputShow, setIsInputShow] = useState<boolean>(true);

    const { keywordCategories } = eventStore();
    const etcCategory = keywordCategories.find(
      el => el.keywordCategoryId === 1,
    ) as Keyword.KeywordCategory;

    const keywordScrollRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const searchQuery = useSearchQuery.useGetSearchResultQuery();

    const addKeyword = (newKeyword: Keyword.Keyword) => {
      const dupIndex = keywordList.findIndex(item => isKeywordEquals(item, newKeyword));
      // 동일한 키워드가 없으면 삽입
      if (dupIndex === -1) {
        setKeywordList([...keywordList, newKeyword]);
      }
      // 동일한 키워드가 있으면 삭제 후 삽입
      else {
        setKeywordList([
          ...keywordList.slice(0, dupIndex),
          ...keywordList.slice(dupIndex + 1, keywordList.length),
          newKeyword,
        ]);
      }

      setInputValue('');
      setIsInputShow(false);
    };
    const deleteKeyword = (willDeleteKeyword: Keyword.Keyword) => {
      const newList = keywordList.filter(item => !isKeywordEquals(item, willDeleteKeyword));
      setKeywordList(newList);
    };

    const _search = async (searchWord: string) => {
      const searchOption = getSearchOption(searchWord);
      const result = await searchQuery.mutateAsync(searchOption);
      const resultList: Keyword.Keyword[] = result.result.hits.hits
        .map((el: any) => el._source)
        .map((el: any) => ({
          keywordCategoryId: el.category_id,
          keywordCategoryNm: el.category_nm,
          keywordId: el.keyword_id,
          keywordNm: el.keyword_nm,
        }))
        .filter((k: any) => k.keywordCategoryId !== etcCategory.keywordCategoryId);

      let newCandidateList: Keyword.Keyword[] = [];
      // 검색 결과가 있는 경우
      if (resultList.length > 0) {
        newCandidateList = getTopKeywordList(resultList);
        newCandidateList.push({
          keywordCategoryId: etcCategory.keywordCategoryId,
          keywordCategoryNm: etcCategory.keywordCategoryNm,
          keywordId: 0,
          keywordNm: searchWord,
        });
      }
      // 검색 결과가 없으면, 전체 카테고리를 보여줌
      else {
        newCandidateList = keywordCategories.map(category => ({
          keywordCategoryId: category.keywordCategoryId,
          keywordCategoryNm: category.keywordCategoryNm,
          keywordId: 0,
          keywordNm: searchWord,
        }));
      }

      setCandidateList(newCandidateList);
    };
    const search = useCallback(debounce(_search, SEARCH_DEBOUNCE_INTERVAL), []);

    useEffect(() => {
      if (!inputValue || inputValue.length < 2) {
        setCandidate(undefined);
        setCandidateList([]);
        return;
      }
      if (!candidate) {
        search(inputValue);
      }
    }, [inputValue]);

    useEffect(() => {
      if (!candidate) return;

      if (candidate.keywordCategoryId === 1) {
        setCandidateList([candidate]);
        inputRef.current?.focus();
      } else {
        addKeyword(candidate);
      }
    }, [candidate]);

    useEffect(() => {
      onChange && onChange(keywordList);
      onBlur && onBlur();
      setCandidate(undefined);
      setCandidateList([]);
      if (keywordList.length >= KEYWORD_LIST_MAX_SIZE) {
        setIsInputShow(false);
      }
    }, [keywordList, onBlur, onChange]);

    // scroll
    useEffect(() => {
      if (keywordScrollRef.current) {
        keywordScrollRef.current.scrollTo({
          left: keywordScrollRef.current.scrollWidth,
          top: 0,
          behavior: 'smooth',
        });
      }
    }, [isInputShow, keywordList]);

    const onSelectCandidate = (selected: Keyword.Keyword) => setCandidate(selected);
    const onClickAdd = () => {
      setIsInputShow(true);
    };

    const onChangeInput = (ev: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = parserUtils.trimSpaces(ev.target.value);
      setInputValue(newValue);
    };
    const onBlurInput = () => {
      if (!!candidate) {
        addKeyword({
          keywordCategoryId: etcCategory.keywordCategoryId,
          keywordCategoryNm: etcCategory.keywordCategoryNm,
          keywordId: 0,
          keywordNm: inputValue,
        });
      }
    };

    return (
      <Container ref={forwardedRef} tabIndex={0}>
        <KeywordListContainer ref={keywordScrollRef}>
          {keywordList.map(item => (
            <KeywordInputCompleted
              key={`${item.keywordNm}${item.keywordCategoryId}`}
              keyword={item}
              onClickDelete={deleteKeyword}
            />
          ))}
          {isInputShow && (
            <KeywordInput
              value={inputValue}
              placeholder="경품 작성"
              ref={inputRef}
              onChange={onChangeInput}
              onBlur={onBlurInput}
              error={error}
              maxLength={30}
            />
          )}
          {keywordList.length + (isInputShow ? 1 : 0) < 5 && (
            <KeywordAddButton onClick={onClickAdd} />
          )}
        </KeywordListContainer>
        {candidateList.length > 0 && (
          <KeywordCandidateList list={candidateList} onChange={onSelectCandidate} />
        )}
      </Container>
    );
  },
);

export default KeywordControl;
