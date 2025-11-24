import axios from 'axios'

const baseurl = process.env.REACT_APP_BASEURL;

const registerUser = (data) =>{
    return axios.post(`${baseurl}/user/register`, data)
}

const loginUser = (data) =>{
    return axios.post(`${baseurl}/user/login`, data)
}

const AuthServices ={registerUser, loginUser}

export default AuthServices
// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:5000/api/v1", // correct backend URL
// });

// // Register
// export const registerUser = (data) => API.post("/user/register", data);

// // Login
// export const loginUser = (data) => API.post("/user/login", data);

// export default { registerUser, loginUser };
