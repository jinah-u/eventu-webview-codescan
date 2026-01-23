import { useCallback, useEffect, useRef, useState } from 'react';
import useEventWrite from './useEventWrite';
import { SearchService } from 'services/searchService';
import { useDebounce } from 'use-debounce';
import { useInfiniteQuery, useMutation } from '@tanstack/react-query';
import { Keyword, Search } from 'types';
import usePrompt from 'hooks/usePrompt';

const useEventWriteStep3 = () => {
  const {
    msgService,
    navigate,
    openToSnackbar,
    eventId,
    isNew,
    initValues,
    setEventWriteData,
    setEventWriteViewState,
    viewState,
    getInitialValues,
  } = useEventWrite();
  const searchService = new SearchService();
  const MAX_KEYWORD_SELECTION = 5;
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

  const handleInputChange = (value: string) => {
    setInputText(value);
    setShowSuggestions(true);
  };

  const getSearchResults = async (pageParam: number) => {
    if (searchWord.trim() === '') {
      return { hits: [], total: { value: 0 } };
    }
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

  const handleNextPage = async () => {
    const nextData = {
      ...initValues,
      keywordList: selectedKeywords,
    };

    // 임시 저장
    setEventWriteData(nextData);

    // localStorage 동기화 대기
    await new Promise(resolve => setTimeout(resolve, 150));

    if (!isNew) {
      return navigate(`/event/${eventId}/modify/step4`);
    }

    if (viewState.step3) {
      navigate('/event/0/write/step4');
    } else {
      viewState.step3 = true;
      setEventWriteViewState(viewState);
      msgService.postMessage({
        type: 'show-animation',
        payload: { url: '/event/0/write/step4' },
      });
    }
  };

  const handleSuggestionClick = (keyword: string) => {
    const trimmedKeyword = keyword.trim();
    if (trimmedKeyword) {
      setInputText(trimmedKeyword);
      setSearchWord(trimmedKeyword);
    } else {
      setSearchWord(keyword);
    }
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

  useEffect(() => {
    if (isNew) {
      setTimeout(() => {
        if (inputRef.current) inputRef.current.focus();
      }, 100);
    }
  }, [isNew]);

  // selectedKeywords가 변경될 때마다 실시간으로 localStorage에 저장
  useEffect(() => {
    const latestData = getInitialValues();
    setEventWriteData({ ...latestData, keywordList: selectedKeywords });
  }, [selectedKeywords, setEventWriteData, getInitialValues]);

  // 뒤로가기 감지 시 저장
  const confirmCallback = useCallback(async () => {
    const latestData = getInitialValues();
    setEventWriteData({ ...latestData, keywordList: selectedKeywords });
  }, [setEventWriteData, getInitialValues, selectedKeywords]);

  usePrompt({
    when: false,
    confirmCallback,
  });

  return {
    isNew,
    handleNextPage,
    selectedKeywords,
    navigate,
    handleInputChange,
    handleSuggestionClick,
    setShowSuggestions,
    searchSuggestionsMutate,
    showSuggestions,
    isSuggestionLoading,
    inputText,
    suggestions,
    keywordSearchResults,
    handleKeywordSelect,
    containerRef,
    setSuggestions,
    inputRef,
    searchWord,
  };
};

export default useEventWriteStep3;
