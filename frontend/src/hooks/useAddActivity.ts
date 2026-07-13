import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addActivity } from "@/api/activities";

export function useAddActivity() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addActivity,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });

      queryClient.invalidateQueries({
        queryKey: ["group_summary"],
      });
    },
  });
}
