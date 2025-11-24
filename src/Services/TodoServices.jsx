import axios from "axios";

const baseurl = process.env.REACT_APP_BASEURL;

const user = JSON.parse(localStorage.getItem('todoapp') || "{}");

axios.defaults.headers.common['Authorization'] = `Bearer ${user.token}`;

// CREATE TODO
const createTodo = (data) => {
  return axios.post(`${baseurl}/todo/create`, data);
};

// GET ALL TODOS
const getAllTodo = (id) => {
  return axios.get(`${baseurl}/todo/getAll/${id}`);
};

// UPDATE TODO (ADD THIS)
const EditTodo = (id, data) => {
  return axios.patch(`${baseurl}/todo/update/${id}`, data);  
};

// DELETE TODO (optional)
const deleteTodo = (id) => {
  return axios.delete(`${baseurl}/todo/delete/${id}`);
};

const TodoServices = { createTodo, getAllTodo, EditTodo, deleteTodo };

export default TodoServices;





// import axios from "axios";

// // Add token before every request automatically
// axios.interceptors.request.use((config) => {
//   const user = JSON.parse(localStorage.getItem("todoapp") || "{}");

//   if (user?.token) {
//     config.headers.Authorization = `Bearer ${user.token}`;
//   }

//   return config;
// });

// // create todo
// const createTodo = (data) => axios.post("/todo/create", data);

// // get all todos
// const getAllTodo = (id) => axios.get(`/todo/getAll/${id}`);

// //update todo
// const updateTodo = (id,data) =>axios.patch("/todo/update/"+id,data);

// export default { createTodo, getAllTodo,updateTodo };














// // import axios from "axios";

// // // get user token safely
// // const user = JSON.parse(localStorage.getItem("todoapp") || "{}");
// // const token = user?.token || "";

// // // set default auth header only if token exists
// // if (token) {
// //   axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
// // }

// // // creating todo
// // const createTodo = (data) => {
// //   return axios.post("/todo/create", data);
// // };

// // const TodoServices = { createTodo };
// // export default TodoServices;
