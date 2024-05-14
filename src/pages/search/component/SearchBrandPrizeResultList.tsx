import { styled } from '@mui/material';
import SearchBrandPrizeItem from './SearchBrandPrizeItem';

const testData = {
  categoryNm: '카페',
  keywordNm: '스타벅스 아이스아메리카노 Tall 사이즈',
  thumbnailImgUrl:
    'https://s3-alpha-sig.figma.com/img/0278/42ef/0893416675e1063d3e3fd7d7b327f318?Expires=1716163200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=Kgm-gdg0tao03a1W8iLJZV5exCdKYsRu6BwJDezKJP6VjSxH8msimBYTDj61qsk0zx9r4mJzzd8NhisAQOaxgubnwJycrNfpWLmE2xwb6Xx94kEB6ictEe0M0Ne3VMq72y-QB7s4Vcr4MCw-UT3G6uUPF2TlRwQXkTdq8FMjdTDoL5~5oix3fUJg9Sm-6epm5n7RZo-Xn1sh1QWOTl3fLanDnxHxJW-t-YkqoFpWwX2pXE1qVlwymHew7JcMWfzeRNgRkfjuJlCzUUB-ngKOQp5kkRL9cjcwymogbffsvu~VctkgM10bPPP0zFXPsJqv3asmuU5G7GTxQfcIb4c6cg__',
};

const BrandPrizeItemsWrapper = styled('div')({
  display: 'grid',
  rowGap: '36px',
});

const SearchResult = () => {
  return (
    <>
      <BrandPrizeItemsWrapper>
        <SearchBrandPrizeItem
          key={1}
          categoryNm={testData.categoryNm}
          keywordNm={testData.keywordNm}
          thumbnailImgUrl={testData.thumbnailImgUrl}
        />
        <SearchBrandPrizeItem
          key={2}
          categoryNm={testData.categoryNm}
          keywordNm={testData.keywordNm}
          thumbnailImgUrl={testData.thumbnailImgUrl}
        />
        <SearchBrandPrizeItem
          key={3}
          categoryNm={testData.categoryNm}
          keywordNm={testData.keywordNm}
          thumbnailImgUrl={testData.thumbnailImgUrl}
        />
        <SearchBrandPrizeItem
          key={4}
          categoryNm={testData.categoryNm}
          keywordNm={testData.keywordNm}
          thumbnailImgUrl={testData.thumbnailImgUrl}
        />
      </BrandPrizeItemsWrapper>
    </>
  );
};

export default SearchResult;
