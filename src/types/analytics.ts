export namespace Analytics {
  export interface Event {
    eventName: string;
    params?: Record<string, any>;
  }

  export interface UserProperties {
    [key: string]: any;
  }

  export interface SetUserPropertiesEvent {
    properties: UserProperties;
    targets?: string[];
    options?: Record<string, any>;
  }

  export interface SetUserPropertyEvent {
    key: string;
    value: any;
    targets?: string[];
    options?: Record<string, any>;
  }

  export interface UnsetUserPropertiesEvent {
    keys: string[];
    targets?: string[];
  }

  export interface ClearAllUserPropertiesEvent {
    targets?: string[];
  }

  export interface ResetUserEvent {
    targets?: string[];
  }
}
