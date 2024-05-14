import Elasticsearch from '../../components/elasticsearch/Elasticsearch';

interface SearchResultProps {
  searchWord: string;
}

const SearchResult = ({ searchWord }: SearchResultProps) => {
  return (
    <>
      {/*<Elasticsearch*/}
      {/*  index={'keywords_v1'}*/}
      {/*  searchResultFields={{*/}
      {/*    category_id: {},*/}
      {/*    category_nm: {},*/}
      {/*    keyword_id: {},*/}
      {/*    keyword_nm: {},*/}
      {/*    thumbnail_img_url: {},*/}
      {/*  }}*/}
      {/*  searchWord={searchWord}*/}
      {/*/>*/}
    </>
  );
};

export default SearchResult;
