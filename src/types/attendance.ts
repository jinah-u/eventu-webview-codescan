namespace Attendance {
  export interface AttendanceObject {
    id: string;
    name: string;
    description: string;
    completed: boolean;
  }
  export type AttendanceList = AttendanceObject[];
}
export default Attendance;
