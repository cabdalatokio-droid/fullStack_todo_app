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

export const logOutUser=()=>{
  return axios.post("/api/user/logOut-user");
}

export const getCurrentUser = () => {
  return axios.get("/api/user/me");
};