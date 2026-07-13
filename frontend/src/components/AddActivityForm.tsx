import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ActivityType } from "@/types/group";
import { useAddActivity } from "@/hooks/useAddActivity";

type Student = {
  id: string;
  name: string;
};

type AddActivityFormProps = {
  students: Student[];
  onRetry: () => void;
};
export default function AddActivityForm({ students }: AddActivityFormProps) {
  const [studentId, setStudentId] = useState("");
  const [activityType, setActivityType] =
    useState<ActivityType>("lesson_completed");
  const [score, setScore] = useState("");
  const [idempotencyKey, setIdempotencyKey] = useState(crypto.randomUUID());

  const { mutate, isPending, isError, error } = useAddActivity();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const activityData = {
      student_id: studentId,
      type: activityType,
      score: activityType === "quiz_attempted" ? Number(score) : undefined,
      idempotency_key: idempotencyKey,
    };

    mutate(activityData, {
      onSuccess: () => {
        toast.success("Activity added successfully.");

        setStudentId("");
        setActivityType("lesson_completed");
        setScore("");
        setIdempotencyKey(crypto.randomUUID());
      },

      onError: () => {
        toast.error("Failed to add activity. Please try again.");
      },
    });
  }

  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-xl font-semibold text-brand-text">
        Add Activity
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-3">
            <Label className="text-sm font-medium text-brand-text">
              Student
            </Label>

            <Select required value={studentId} onValueChange={setStudentId}>
              <SelectTrigger className="w-full rounded-xl border border-gray-300 bg-white">
                <SelectValue placeholder="Select a student" />
              </SelectTrigger>

              <SelectContent className="rounded-xl border border-gray-300 bg-white shadow-lg">
                {students.map((student) => (
                  <SelectItem key={student.id} value={student.id}>
                    {student.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-medium text-brand-text">
              Activity Type
            </Label>

            <Select
              value={activityType}
              onValueChange={(value) => setActivityType(value as ActivityType)}
            >
              <SelectTrigger className="w-full rounded-xl border border-gray-300 bg-white">
                <SelectValue placeholder="Select activity type" />
              </SelectTrigger>

              <SelectContent className="rounded-xl border border-gray-300 bg-white shadow-lg">
                <SelectItem value="lesson_completed">
                  Lesson Completed
                </SelectItem>

                <SelectItem value="quiz_attempted">Quiz Attempted</SelectItem>

                <SelectItem value="note_added">Note Added</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {activityType === "quiz_attempted" && (
          <div className="space-y-2">
            <Label>Quiz Score</Label>

            <Input
              required
              type="number"
              min={0}
              max={100}
              placeholder="Enter quiz score"
              value={score}
              onChange={(e) => setScore(e.target.value)}
            />
          </div>
        )}
        {isError && (
          <p className="mt-3 text-right text-sm text-red-600">
            {(error as Error).message}
          </p>
        )}

        <div className="flex justify-end">
          <Button type="submit" disabled={isPending}>
            {isPending ? "Adding..." : "Add Activity"}
          </Button>
        </div>
      </form>
    </section>
  );
}
