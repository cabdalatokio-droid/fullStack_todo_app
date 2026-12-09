import axios from "axios";

export const loginUser = (formData) => {
  return axios.post("/api/user/login-user", formData);
};

export const registerUser=(formData)=>{
 return  axios.post('/api/user/register-user',formData)
}