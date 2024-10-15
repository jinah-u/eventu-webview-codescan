namespace Platform {
  export type OS = 'ios' | 'android';
  export type Version = number | string;
  export type ReactNativeVersion = { major: number; minor: number; patch: number };
  export interface DefaultProps {
    os: OS;
    version: Version;
    reactNativeVersion: ReactNativeVersion;
    isTesting: boolean;
  }
  export interface AndroidProps {}
}
export default Platform;
