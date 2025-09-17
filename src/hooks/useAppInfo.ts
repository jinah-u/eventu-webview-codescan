import { useEffect, useState } from 'react';
import { AppInfo } from 'types/appInfo';
import usePostMessage from './usePostMessage.hook';
import { PostMessageService } from 'services';

export const useAppInfo = (msgService: PostMessageService) => {
  const [appInfo, setAppInfo] = useState<AppInfo>(null);
  const { getAppInfo } = usePostMessage(msgService);

  useEffect(() => {
    getAppInfo().then(result => {
      setAppInfo(result.payload);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return appInfo;
};
