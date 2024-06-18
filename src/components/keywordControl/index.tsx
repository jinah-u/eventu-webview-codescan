import { forwardRef, useCallback, useEffect, useRef, useState } from 'react';
import { debounce, styled } from '@mui/material';
import { eventStore } from 'stores';
import { getGroupedKeywordList, getSearchOption, isKeywordEquals } from './helper';
import useSearchQuery from 'queries/useSearchQuery';
import { Event } from 'types/event';
import KeywordCandidateList from './component/KeywordCandidateList';
import KeywordInputCompleted from './component/KeywordInputCompleted';
import KeywordInput from './component/KeywordInput';
import KeywordAddButton from './component/KeywordAddButton';

/**
 * constants
 */
const KEYWORD_LIST_MAX_SIZE = 5;

/**
 * styled components
 */
const Container = styled('div')`
  white-space: nowrap;
  overflow-x: scroll;
  &::-webkit-scrollbar {
    display: none;
  }
`;
const InputsContainer = styled('div')`
  display: flex;
  gap: 12px;
  white-space: nowrap;
  overflow-x: scroll;
  &::-webkit-scrollbar {
    display: none;
  }
`;

/**
 * Component
 */
interface KeywordControlProps {
  value: Keyword.Keyword[];
  onChange?: (v: Keyword.Keyword[]) => any;
  onBlur?: () => any;
}
// todo: refactoring
const KeywordControl = forwardRef<HTMLDivElement, KeywordControlProps>(
  ({ value, onChange, onBlur }, ref) => {
    const [keywordList, setKeywordList] = useState<Keyword.Keyword[]>(value);
    const [candidate, setCandidate] = useState<Keyword.Keyword>();
    const [candidateList, setCandidateList] = useState<Keyword.Keyword[]>([]);
    const [inputValue, setInputValue] = useState<string>('');
    const [isInputShow, setIsInputShow] = useState<boolean>(true);
    const [isAddButtonShow, setIsAddButtonShow] = useState<boolean>(true);

    const { keywordCategories } = eventStore();
    const etcCategory = keywordCategories.find(
      el => el.keywordCategoryId === 1,
    ) as Keyword.KeywordCategory;

    const inputRef = useRef<HTMLInputElement>(null);

    const searchQuery = useSearchQuery.useGetSearchResultQuery();

    const addKeyword = (newKeyword: Keyword.Keyword) => {
      // 동일한 키워드가 있으면 삽입하지 않음
      const dupItem = keywordList.find(item => isKeywordEquals(item, newKeyword));
      if (!dupItem) setKeywordList([...keywordList, newKeyword]);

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
        }));

      let newCandidateList: Keyword.Keyword[] = [];
      if (resultList.length > 0) {
        newCandidateList = [
          ...getGroupedKeywordList(resultList),
          {
            keywordCategoryId: etcCategory.keywordCategoryId,
            keywordCategoryNm: etcCategory.keywordCategoryNm,
            keywordId: 0,
            keywordNm: searchWord,
          },
        ];
      } else {
        newCandidateList = keywordCategories.map(category => ({
          keywordCategoryId: category.keywordCategoryId,
          keywordCategoryNm: category.keywordCategoryNm,
          keywordId: 0,
          keywordNm: searchWord,
        }));
      }

      setCandidateList(newCandidateList);
    };
    const search = useCallback(debounce(_search, 1000), []);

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
        setIsAddButtonShow(false);
      } else {
        setIsAddButtonShow(true);
      }
    }, [keywordList]);

    const onSelectCandidate = (selected: Keyword.Keyword) => setCandidate(selected);
    const onClickAdd = () => setIsInputShow(true);
    const onInputBlur = () => {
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
      <Container ref={ref} tabIndex={0}>
        <InputsContainer>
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
              onChange={e => setInputValue(e.target.value.trim())}
              ref={inputRef}
              onBlur={onInputBlur}
            />
          )}
          {isAddButtonShow && <KeywordAddButton onClick={onClickAdd} />}
        </InputsContainer>
        {candidateList.length > 0 && (
          <KeywordCandidateList list={candidateList} onChange={onSelectCandidate} />
        )}
      </Container>
    );
  },
);

export default KeywordControl;
