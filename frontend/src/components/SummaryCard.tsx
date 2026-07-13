import { Sparkles } from "lucide-react";
import LoadingState from "./common/LoadingState";
import ErrorState from "./common/ErrorState";
type Props = {
  isLoading: boolean;
  summary: string;
  error: Error | null;
  onRetry: () => void;
};

export default function SummaryCard({
  summary,
  isLoading,
  error,
  onRetry,
}: Props) {
  if (isLoading) {
    return <LoadingState title="AI Summary" message="  Loading summary..." />;
  }
  if (error) {
    return (
      <ErrorState
        title="AI Summary"
        message={error.message}
        onRetry={onRetry}
      />
    );
  }
  return (
    <section className="mt-6 rounded-xl border border-purple-100 bg-white p-6 shadow-sm">
      <div className="mb-3 flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-[#A855F8]" />
        <h2 className="text-lg font-semibold text-[#323232]">At a glance</h2>
      </div>

      <p className="leading-7 text-[#5A5A5A]">{summary}</p>
    </section>
  );
}
