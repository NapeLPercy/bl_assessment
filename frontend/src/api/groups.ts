const API_URL = import.meta.env.VITE_API_URL;

//get group data
export async function getGroupDetails(groupId: string) {
  try {
    const response = await fetch(`${API_URL}/groups/${groupId}/details`);

    if (!response.ok) {
      let message = "Failed to fetch group details.";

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
        "Unable to connect to the server. Please check your internet connection.",
      );
    }

    throw error;
  }
}

//get activity chart and student table 
export async function getDashboard(groupId: string) {
  try {
    const response = await fetch(`${API_URL}/dashboard/${groupId}`, {
      headers: {
        "X-API-Key": import.meta.env.VITE_AUTH_API_KEY,
      },
    });

    if (!response.ok) {
      let message = "Failed to load dashboard.";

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
        "Unable to connect to the server. Please check your internet connection.",
      );
    }

    throw error;
  }
}

//get group id

export async function getGroupId() {
  try {
    const response = await fetch(`${API_URL}/groups`);

    if (!response.ok) {
      let message = "Failed to load study group.";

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
