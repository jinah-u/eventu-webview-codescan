import { useEffect, useRef, useState } from 'react';
import { PostMessageService } from 'services';
import { useAdpopcornStore } from 'stores/adpopcorn.store';
import { AdpopcornEvent, NativeBannerAdInstance } from 'types/adpopcorn';
import { useAppInfo } from './useAppInfo';
const SCRIPT_ID = 'adpopcorn-sdk';
const SCRIPT_URL = 'https://webapi.adpopcorn.com/ssp/web-sdk/ap-ssp-web-sdk-1.12.0.min.js';
const msgService = new PostMessageService();

const getAppKey = (os?: 'android' | 'ios') => {
  return os === 'ios'
    ? process.env.REACT_APP_ADPOPCORN_IOS_APP_KEY
    : process.env.REACT_APP_ADPOPCORN_AOS_APP_KEY;
};

/**
 * INITIALIZE ADPOPCORN SDK
 */
export const useInitAdpopcorn = () => {
  const { scriptStatus, setScriptStatus } = useAdpopcornStore(state => state);
  const appInfo = useAppInfo(msgService);

  useEffect(() => {
    if (!msgService.isWebView) return;
    if (!appInfo) return;
    if (scriptStatus !== 'loading') return;

    const script = document.createElement('script');
    const onload = () => {
      window.AdPopcornSSPWebSDK.cmd.push(() => {
        window.AdPopcornSSPWebSDK.init({
          app_key: getAppKey(appInfo.os),
          placement_id: 'UNKNOWN',
          log_enabled: true,
        });

        if (appInfo.os === 'android') {
          window.AdPopcornSSPWebSDK.setConfig({
            adid: appInfo.deviceAdid,
            model: appInfo.model,
            manufacturer: appInfo.manufacturer,
            os_version: appInfo.osVersion,
          });
        }

        if (appInfo.os === 'ios') {
          window.AdPopcornSSPWebSDK.setConfig({
            adid: appInfo.deviceAdid,
            model: appInfo.model,
            manufacturer: appInfo.manufacturer,
            os_version: appInfo.osVersion,
          });
        }
      });
      setScriptStatus('succeed');
    };
    const onerror = () => {
      setScriptStatus('failed');
    };

    script.onload = onload;
    script.onerror = onerror;
    script.src = SCRIPT_URL;
    script.async = true;
    script.id = SCRIPT_ID;
    document.head.appendChild(script);
  }, [appInfo, scriptStatus, setScriptStatus]);
};

/**
 * LOAD ADPOPCORN NATIVE_BANNER
 */
export const useLoadNativeBanner = (iosPlacementId: string, aosPlacementId: string) => {
  const instance = useRef<NativeBannerAdInstance>(null);

  const scriptStatus = useAdpopcornStore(state => state.scriptStatus);
  const appInfo = useAppInfo(msgService);
  const [adResult, setAdResult] = useState<AdpopcornEvent | null>(null);

  useEffect(() => {
    if (scriptStatus !== 'succeed') return;
    if (!appInfo) return;

    const loadNativeAd = () => {
      const native = window.AdPopcornSSPWebSDK.createNative({
        placement_id: appInfo.os === 'ios' ? iosPlacementId : aosPlacementId,
        app_key: getAppKey(appInfo.os),
      });
      instance.current = native;
      native.addEventListener('adLoadCompleted', ev => {
        setAdResult(ev);
      });
      native.loadAd();
    };

    window.AdPopcornSSPWebSDK.cmd.push(loadNativeAd);
  }, [scriptStatus, appInfo, iosPlacementId, aosPlacementId]);

  return { instance, adResult };
};

export type RewardVideoStatus = 'loading' | 'playing' | 'completed';
