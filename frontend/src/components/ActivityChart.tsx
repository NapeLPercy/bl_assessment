import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { format } from "date-fns";
import type { ActivityChartData } from "@/types/activity";
import LoadingState from "./common/LoadingState";
import ErrorState from "./common/ErrorState";
type ActivityChartProps = {
  data: ActivityChartData[];
  isLoading: boolean;
  error: Error | null;
  onRetry: () => void;
};

export default function ActivityChart({
  data,
  isLoading,
  error,
  onRetry,
}: ActivityChartProps) {
  if (isLoading) {
    return (
      <LoadingState
        title="Activity Over Time"
        message="Loading activity chart..."
      />
    );
  }
  if (error) {
    return (
      <ErrorState
        title="Activity Over Time"
        message={error.message}
        onRetry={onRetry}
      />
    );
  }

  return (
    <section className="mt-8 rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-lg font-semibold text-[#323232]">
        Activity Over Time
      </h2>

      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="activityGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#A855F8" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#A855F8" stopOpacity={0.03} />
            </linearGradient>
          </defs>

          <CartesianGrid
            stroke="#ECECEC"
            strokeDasharray="3 3"
            vertical={false}
          />

          <XAxis
            dataKey="date"
            tickFormatter={(value) => format(new Date(value), "dd MMM")}
            tick={{ fill: "#323232", fontSize: 12 }}
            tickLine={false}
            axisLine={false}
          />

          <YAxis
            allowDecimals={false}
            tick={{ fill: "#323232", fontSize: 12 }}
            tickLine={false}
            axisLine={false}
          />

          <Tooltip
            labelFormatter={(value) => format(new Date(value), "dd MMM yyyy")}
            contentStyle={{
              borderRadius: "12px",
              border: "1px solid #E5E5E5",
              backgroundColor: "#FFFFFF",
            }}
          />

          <Area
            type="monotone"
            dataKey="activities"
            stroke="#A855F8"
            strokeWidth={3}
            fill="url(#activityGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </section>
  );
}
