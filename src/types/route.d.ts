declare module Route {
  type DirectionType = 'left' | 'right' | 'up' | 'down' | 'none';
  type EventType = 'push' | 'replace' | 'pop';
  interface Data extends Header.State {
    eventType: EventType;
    path: string;
    direction: DirectionType;
    isBottomTab?: boolean;
    title?: string;
  }
}
