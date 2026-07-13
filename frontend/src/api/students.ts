const API_URL = import.meta.env.VITE_API_URL;

//get table data
export async function getStudents(groupId: string) {
  try {
    const response = await fetch(`${API_URL}/groups/${groupId}/students`);

    if (!response.ok) {
      let message = "Failed to fetch students.";

      try {
        const error = await response.json();
        message = error.detail ?? message;
      } catch {}

      if (response.status >= 500) {
        message = "A server error occurred. Please try again.";
      }

      throw new Error(message);
    }

    return response.json();
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        "Unable to connect to the server. Please check your internet connection."
      );
    }

    throw error;
  }
}