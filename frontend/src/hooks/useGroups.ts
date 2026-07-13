import { useQuery } from "@tanstack/react-query";
import {
  getGroupDetails,
  getDashboard,
  getGroupId
} from "@/api/groups";

export function useGroupDetails(groupId: string) {
  return useQuery({
    queryKey: ["group_details", groupId],
    queryFn: () => getGroupDetails(groupId),
    retry:false
  });
}

export function useDashboard(groupId: string) {
  return useQuery({
    queryKey: ["dashboard", groupId],
    queryFn: () => getDashboard(groupId),
    retry:false
  });
}

export function useGroup() {
  return useQuery({
    queryKey: ["group"],
    queryFn: getGroupId,
    retry:false
  });
}
