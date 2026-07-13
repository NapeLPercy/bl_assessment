import { useQuery } from "@tanstack/react-query";
import { getGroupSummary } from "@/api/summary";

export function useGroupSummary(groupId: string) {
  return useQuery({
    queryKey: ["group_summary", groupId],
    queryFn: () => getGroupSummary(groupId),
    retry:false
    //enabled: !!groupId,
  });
}