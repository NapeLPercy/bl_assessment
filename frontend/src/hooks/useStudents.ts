import { useQuery } from "@tanstack/react-query";
import { getStudents } from "@/api/students";

export function useGetStudents(groupId: string) {
  return useQuery({
    queryKey: ["group_students", groupId],
    queryFn: () => getStudents(groupId),
    retry:false
  });
}