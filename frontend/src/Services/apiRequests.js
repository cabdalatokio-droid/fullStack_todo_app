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
