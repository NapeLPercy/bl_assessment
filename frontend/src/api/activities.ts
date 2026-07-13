import type { CreateActivity } from "@/types/activity";

const API_URL = import.meta.env.VITE_API_URL;

export async function addActivity(activityData: CreateActivity) {
  try {
    const response = await fetch(
      `${API_URL}/students/${activityData.student_id}/activities`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": activityData.idempotency_key,
        },
        body: JSON.stringify(activityData),
      },
    );

    if (!response.ok) {
      let message = "Something went wrong.";

      try {
        const error = await response.json();
        message = error.detail ?? message;
      } catch {
        // Response wasn't JSON
      }

      if (response.status >= 500) {
        message = "A server error occurred. Please try again shortly.";
      }

      throw new Error(message);
    }

    return response.json();
  } catch (error) {
    if (error instanceof TypeError) {
      // Fetch failed before getting any HTTP response
      throw new Error(
        "Unable to connect to the server. Please check your internet connection and try again.",
      );
    }

    throw error;
  }
}
