declare module Attendance {
  interface AttendanceObject {
    id: string;
    name: string;
    description: string;
    completed: boolean;
  }
  type AttendanceList = AttendanceObject[];
}
