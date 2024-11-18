export namespace Analytics {
  export interface Event {
    eventName: string;
    params?: Record<string, any>;
  }
}
