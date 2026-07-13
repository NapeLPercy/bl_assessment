export interface Student {
  id: string;
  name: string;
  totalActivities: number;
  averageQuizScore: number;
  lastActive: string;
}

export interface StudyGroup {
  id: string;
  name: string;
  students: Student[];
}

export type ActivityType =
  | "quiz_attempted"
  | "lesson_completed"
  | "note_added";

