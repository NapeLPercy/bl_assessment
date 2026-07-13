import type { ActivityType } from "./group";

export interface CreateActivity {
  student_id: string;
  type: ActivityType;
  score?: number;
  idempotency_key: string;
}

export type ActivityChartData = {
  date: string;
  activities: number;
};