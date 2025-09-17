export type AppInfo = {
  deviceAdid: string | null;
  deviceUuid: string;
  model: string;
  manufacturer: string;
  appVersion: string;
  os: 'android' | 'ios';
  osVersion: string;
};
