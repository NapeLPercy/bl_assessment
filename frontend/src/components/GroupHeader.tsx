import LoadingState from "./common/LoadingState";
import ErrorState from "./common/ErrorState";
type GroupHeaderProps = {
  name?: string;
  studentCount?: number;
  isLoading: boolean;
  error: Error | null;
  onRetry: () => void;
};

export default function GroupHeader({
  name,
  studentCount,
  isLoading,
  error,
  onRetry,
}: GroupHeaderProps) {
  if (isLoading) {
    return <LoadingState title="Study Group" message="Loading group..." />;
  }
  if (error) {
    return <ErrorState title="Study Group" message={error.message} onRetry={onRetry} />;
  }

  return (
    <header className="rounded-xl bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="mb-1 text-sm font-medium uppercase tracking-wide text-brand-purple">
            Study Group
          </p>

          <h1 className="text-3xl font-semibold text-brand-text">{name}</h1>
        </div>

        <div className="rounded-xl bg-brand-purple px-5 py-3 text-center text-white">
          <p className="text-3xl font-bold">{studentCount}</p>
          <p className="text-sm opacity-90">
            {studentCount === 1 ? "Student" : "Students"}
          </p>
        </div>
      </div>
    </header>
  );
}
