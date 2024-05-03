declare module Platform {
  type OS = 'ios' | 'android';
  type Version = number | string;
  type ReactNativeVersion = { major: number; minor: number; patch: number };
  interface DefaultProps {
    os: OS;
    version: Version;
    reactNativeVersion: ReactNativeVersion;
    isTesting: boolean;
  }
  interface AndroidProps {}
}
