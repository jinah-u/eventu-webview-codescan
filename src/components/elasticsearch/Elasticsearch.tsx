import {
  ErrorBoundary,
  Results,
  SearchBox,
  SearchProvider,
  WithSearch,
} from '@elastic/react-search-ui';
import { AutocompleteQueryConfig, SearchDriverOptions } from '@elastic/search-ui';
import ElasticsearchAPIConnector from '@elastic/search-ui-elasticsearch-connector';
import { Layout } from '@elastic/react-search-ui-views';
import { setSearchTerm } from '@elastic/search-ui/lib/cjs/actions';
import { useEffect } from 'react';

interface ElasticsearchProps {
  index: string;
  searchResultFields: Fields;
  autoCompleteSearchFields?: Fields;
  autoCompleteResultFields?: Fields;
  autoCompleteAmount?: number;
  searchWord: string;
}

interface Fields {
  [index: string]: {};
}

const Elasticsearch = ({
  index,
  searchResultFields,
  autoCompleteSearchFields,
  autoCompleteResultFields,
  autoCompleteAmount,
  searchWord,
}: ElasticsearchProps) => {
  const connector = new ElasticsearchAPIConnector({
    // host: "http://121.161.22.225:9200", //elasticsearch
    host: 'http://localhost:8080/v1/search', //spring boot
    index: index,
  });

  const autocompleteQuery: AutocompleteQueryConfig = {
    results: {
      search_fields: autoCompleteSearchFields,
      resultsPerPage: autoCompleteAmount || 5,
      result_fields: autoCompleteResultFields,
    },
  };

  const config: SearchDriverOptions = {
    debug: true,
    alwaysSearchOnInitialLoad: true,
    apiConnector: connector,
    searchQuery: {
      result_fields: searchResultFields,
    },
    autocompleteQuery:
      autoCompleteSearchFields && autoCompleteResultFields ? autocompleteQuery : undefined,
  };

  return (
    <SearchProvider config={config}>
      <WithSearch
        mapContextToProps={({ searchTerm, wasSearched, setSearchTerm }) => ({
          searchTerm,
          wasSearched,
          setSearchTerm,
        })}>
        {({ wasSearched, setSearchTerm, searchTerm }) => {
          console.log(searchWord);
          setSearchTerm(searchWord);
          return (
            <div className="Elasticsearch">
              <ErrorBoundary>
                <Layout
                  // header={<SearchBox debounceLength={300} searchAsYouType={true} />}
                  bodyContent={
                    <Results
                      titleField="title"
                      // urlField="nps_link"
                      // thumbnailField="image_url"
                      shouldTrackClickThrough={true}
                    />
                  }
                  // bodyFooter={<Paging />}
                />
              </ErrorBoundary>
            </div>
          );
        }}
      </WithSearch>
    </SearchProvider>
  );
};

export default Elasticsearch;
