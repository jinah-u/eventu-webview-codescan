import { ErrorBoundary, SearchProvider, WithSearch } from '@elastic/react-search-ui';
import { AutocompleteQueryConfig, SearchDriverOptions } from '@elastic/search-ui';
import ElasticsearchAPIConnector from '@elastic/search-ui-elasticsearch-connector';

interface ElasticsearchProps {
  index: string;
  searchResultFields: Fields;
  autoCompleteSearchFields?: Fields;
  autoCompleteResultFields?: Fields;
  autoCompleteAmount?: number;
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
        mapContextToProps={({ wasSearched, setSearchTerm }) => ({
          wasSearched,
          setSearchTerm,
        })}>
        {({ wasSearched, setSearchTerm }) => {
          return (
            <div className="Elasticsearch">
              <ErrorBoundary></ErrorBoundary>
            </div>
          );
        }}
      </WithSearch>
    </SearchProvider>
  );
};

export default Elasticsearch;
