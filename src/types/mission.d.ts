declare module Mission {
  interface MissionObject {
    id: string;
    name: string;
    description: string;
    completed: boolean;
  }
  type MissionList = MissionObject[];
}
