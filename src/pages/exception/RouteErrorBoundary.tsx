import { isRouteErrorResponse, useRouteError } from 'react-router-dom';

const RouteErrorBoundary = () => {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    switch (error.status) {
      case 400:
        return <div>400</div>;
      case 401:
        return <div>401</div>;
      case 403:
        return <div>403</div>;
      case 404:
        return <div>404</div>;
      case 500:
        return <div>500</div>;
      case 503:
        return <div>503</div>;
    }
  }
  return <div>error</div>;
};
export default RouteErrorBoundary;
