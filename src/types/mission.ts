namespace Mission {
  export interface MissionObject {
    id: string;
    name: string;
    description: string;
    completed: boolean;
  }
  export type MissionList = MissionObject[];
}
export default Mission;
