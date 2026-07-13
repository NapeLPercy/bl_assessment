import { useParams } from "react-router-dom";
import { useGroupDetails, useDashboard } from "@/hooks/useGroups";
import { useGetStudents } from "@/hooks/useStudents";
import { useGroupSummary } from "@/hooks/useSummary";
import GroupHeader from "@/components/GroupHeader";
import StudentTable from "@/components/StudentTable";
import AddActivityForm from "@/components/AddActivityForm";
import ActivityChart from "@/components/ActivityChart";
import SummaryCard from "@/components/SummaryCard";

export default function StudyGroupPage() {
  const { id } = useParams();

  const {
    data: group,
    isLoading: isGroupLoading,
    error: groupError,
    refetch: refetchGroup,
  } = useGroupDetails(id!);

  const {
    data: dashboard,
    isLoading: isDashboardLoading,
    error: dashboardError,
    refetch: refetchDashboard,
  } = useDashboard(id!);

  const {
    data: students,
    isLoading: isStudentsLoading,
    error: studentsError,
    refetch: refetchStudents,
  } = useGetStudents(id!);

  const {
    data: summary,
    isLoading: isSummaryLoading,
    refetch: refetchSummary,
  } = useGroupSummary(id!);


  return (
    <main className="min-h-screen bg-brand-background p-6">
      <div className="mx-auto max-w-6xl space-y-6">

        <GroupHeader
          name={group?.name}
          studentCount={group?.student_count}
          isLoading={isGroupLoading}
          error={groupError}
          onRetry={refetchGroup}
        />


        <SummaryCard
          summary={summary?.summary}
          isLoading={isSummaryLoading}
          error={groupError}
          onRetry={refetchSummary}
        />


        <StudentTable
          students={dashboard?.stats ?? []}
          isLoading={isDashboardLoading}
          error={dashboardError}
          onRetry={refetchDashboard}
        />


        <ActivityChart
          data={dashboard?.activity_chart ?? []}
          isLoading={isDashboardLoading}
          error={dashboardError}
          onRetry={refetchDashboard}
        />


        <AddActivityForm
          students={students ?? []}
          onRetry={refetchStudents}
        />

      </div>
    </main>
  );
}