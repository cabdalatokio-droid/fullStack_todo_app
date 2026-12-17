import axios from "axios";

export const loginUser = (formData) => {
  return axios.post("/api/user/login-user", formData);
};

export const registerUser = (formData) => {
  return axios.post("/api/user/register-user", formData);
};

export const createTodo = (formData) => {
  return axios.post("/api/todo/create-todo", formData);
};

export const getTodos = () => {
  return axios.get("/api/todo/get-todos");
};

export const updateTodoStatus = (status, todoId) => {
  return axios.post(
    `/api/todo/updateTodo-status/${todoId}`,
    { status }
  );
};

export const updateTodo = (todoId, updateData) => {
  return axios.patch(
    `/api/todo/update-todo/${todoId}`,
    updateData
  );
};

export const deleteTodo = (todoId) => {
  return axios.delete(`/api/todo/delete-todo/${todoId}`);
};

export const logOutUser = () => {
  return axios.post("/api/user/logOut-user");
};

export const getCurrentUser = () => {
  return axios.get("/api/user/me");
};

// Global axios interceptor to handle session expiry / 401 responses
// Runs for every outgoing request and catches 401s from session expiry
// (server TTL hit, logout from another tab, etc.). Auth endpoints that
// legitimately return 401 (login, register) are excluded so a bad login
// never triggers the logout flow, and logOut-user is excluded to keep a
// failed logout from re-triggering the interceptor.
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      const url = error.config?.url || "";
      const isAuthEndpoint =
        url.includes("/api/user/login-user") ||
        url.includes("/api/user/register-user") ||
        url.includes("/api/user/logOut-user");

      if (!isAuthEndpoint) {
        // Fire-and-forget: destroy the server-side session so every tab
        // sees it revoked. The redirect itself is handled by UserProvider.
        logOutUser().catch(() => {
          // Best-effort; ignore errors.
        });
        // Dispatch a custom event so UI components can react consistently
        window.dispatchEvent(new CustomEvent("auth:unauthorized"));
      }
    }
    return Promise.reject(error);
  }
);
