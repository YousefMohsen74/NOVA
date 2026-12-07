
"use server";

export async function subscribeAction(
  email: string,
): Promise<{ success: true } | { success: false; error: string }> {
  const trimmed = email.trim().toLowerCase();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return {
      success: false,
      error: "Please enter a valid email.",
    };
  }

  const backendUrl = process.env.BACKEND_BASE_URL;

  if (!backendUrl) {
    return {
      success: false,
      error: "Newsletter subscriptions are currently unavailable.",
    };
  }

  try {
    const response = await fetch(`${backendUrl}newsletter`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email: trimmed }),
    });

    const result = await response.json();

    if (!response.ok || result.status === "error" || result.status === "fail") {
      return {
        success: false,
        error: result.message || "Unable to subscribe. Please try again.",
      };
    }

    return { success: true };
  } catch {
    return {
      success: false,
      error: "Unable to connect. Please try again later.",
    };
  }
}
