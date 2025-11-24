import {Routes, Route} from 'react-router-dom'
import Landing from './pages/Landing/Landing'
import Login from './pages/Auth/Login'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Register from './pages/Auth/Register'
import TodoList from './pages/Todos/TodoList'
import {Toaster} from 'react-hot-toast';

function App() {
  return (
   <>
      <Routes>
        <Route path='/' element={<Landing />} />
        <Route path='/home' element={<Home />} />
        <Route path='/login' element={<Login/>} />
        <Route path='/register' element={<Register/>} />
        <Route path='/about' element={<About />} />
        <Route path='/todolist' element={<TodoList />} />
      </Routes>
      <Toaster />
   </> 
  );
}

export default App;
