import { create } from 'zustand';
import { Route } from 'types';

interface RouteInterceptorStoreState {
  callback: (routeData: Route.Data) => Promise<Route.Data | undefined>;
}
interface RouteInterceptorStoreAction {
  setCallback: (callback: RouteInterceptorStoreState['callback']) => unknown;
}

const defaultCallback = async (routeData: Route.Data) => routeData;
const store = create<RouteInterceptorStoreState & RouteInterceptorStoreAction>()(set => ({
  callback: defaultCallback,
  setCallback: callback => set({ callback }),
}));

const useRouteInterceptor = () => {
  const { callback, setCallback } = store();

  const interceptAsync = callback;
  const clearCallback = () => setCallback(defaultCallback);

  return { interceptAsync, setCallback, clearCallback };
};

export default useRouteInterceptor;
