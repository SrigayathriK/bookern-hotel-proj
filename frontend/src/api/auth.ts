const API_BASE_URL = import.meta.env.VITE_BACKEND_URL || "";

export const register = async (formData: {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  city: string;
  country: string;
}) => {
  const response = await fetch(`${API_BASE_URL}/api/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(formData),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Registration failed");
  return data;
};

export const signIn = async (formData: { email: string; password: string }) => {
  const response = await fetch(`${API_BASE_URL}/api/auth/signin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(formData),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Sign in failed");
  return data;
};

export const signOut = async () => {
  const response = await fetch(`${API_BASE_URL}/api/auth/signout`, {
    method: "POST",
    credentials: "include",
  });
  if (!response.ok) throw new Error("Sign out failed");
};

export const validateToken = async () => {
  const response = await fetch(`${API_BASE_URL}/api/auth/validate-token`, {
    credentials: "include",
  });
  if (!response.ok) throw new Error("Token invalid");
  return response.json();
};
