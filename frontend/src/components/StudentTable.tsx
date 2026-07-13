import { useMemo, useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { ArrowUpDown } from "lucide-react";
import LoadingState from "./common/LoadingState";
import ErrorState from "./common/ErrorState";

type StudentStats = {
  student_id: string;
  student_name: string;
  total_activities: number;
  average_quiz_score: string;
  last_active: string;
};

type StudentTableProps = {
  students: StudentStats[];
  isLoading: boolean;
  error: Error | null;
  onRetry: () => void;
};

type SortField = "activities" | "score";

export default function StudentTable({
  students,
  isLoading,
  error,
  onRetry,
}: StudentTableProps) {
  const [sortField, setSortField] = useState<SortField>("activities");
  const [ascending, setAscending] = useState(false);

  function handleSort(field: SortField) {
    if (field === sortField) {
      setAscending(!ascending);
    } else {
      setSortField(field);
      setAscending(false);
    }
  }

  const sortedStudents = useMemo(() => {
    const copy = [...students];

    copy.sort((a, b) => {
      const aValue =
        sortField === "activities"
          ? a.total_activities
          : Number(a.average_quiz_score);

      const bValue =
        sortField === "activities"
          ? b.total_activities
          : Number(b.average_quiz_score);

      return ascending ? aValue - bValue : bValue - aValue;
    });

    return copy;
  }, [students, sortField, ascending]);

  if (isLoading) {
    return <LoadingState title="Students" message="Loading students..." />;
  }

  if (error) {
    return (
      <ErrorState title="Students" message={error.message} onRetry={onRetry} />
    );
  }

  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-xl font-semibold text-brand-text">Students</h2>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b text-left text-sm text-gray-500">
              <th className="pb-3">Student</th>

              <th
                onClick={() => handleSort("activities")}
                className="cursor-pointer pb-3"
              >
                <div className="flex items-center gap-2">
                  Activities
                  <ArrowUpDown size={16} />
                </div>
              </th>

              <th
                onClick={() => handleSort("score")}
                className="cursor-pointer pb-3"
              >
                <div className="flex items-center gap-2">
                  Average Quiz
                  <ArrowUpDown size={16} />
                </div>
              </th>

              <th className="pb-3">Last Active</th>
            </tr>
          </thead>

          <tbody>
            {sortedStudents.map((student) => (
              <tr
                key={student.student_id}
                className="border-b last:border-none hover:bg-gray-50"
              >
                <td className="py-4 font-medium text-brand-text">
                  {student.student_name}
                </td>

                <td className="py-4">{student.total_activities}</td>

                <td className="py-4 font-medium text-brand-purple">
                  {Number(student.average_quiz_score).toFixed(0)}%
                </td>

                <td className="py-4 text-gray-600">
                  {formatDistanceToNow(new Date(student.last_active), {
                    addSuffix: true,
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
