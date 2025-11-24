import React,{useState} from 'react'
import { Link, useNavigate } from 'react-router-dom'
import "./Authstyle.css"
import AuthServices from '../../Services/AuthServices'
import axios from 'axios'
import toast from 'react-hot-toast'
import Hero from "../../assets/images/hero1.jpg"

const Login = () => {

  const [email,setEmail] = useState('')
  const [password,setPassword]=useState('')

  const navigate = useNavigate()

  //login function

  const loginHandler = async (e)=> {

        try{
         e.preventDefault();
         const data = {email,password}
         const res = await AuthServices.loginUser(data)
         toast.success(res.data.message)
         navigate("/home")
         localStorage.setItem("todoapp" , JSON.stringify(res.data))

        //  const res = await axios.post("http://localhost:5000/api/v1/user/login",data)
         console.log(res.data);
        }
        catch(error)
        {
          const msg=(error.response && error.response.data && error.response.data.message) || error.message || error.toString();
          toast.error(msg)
          console.log(error)
        }
    
    }



  return (
   <div className='test-container'>
    <div className='form-container'>
      <div className="form">
        <div className='user'>
            <i className='fa-solid fa-circle-user'> </i>
        </div>
        <div className='mb-3'>
            <input type="email" className='form-control'  placeholder='Enter Email' value={email} onChange={(e)=> setEmail(e.target.value)} />
            <input type="password" className='fa-eye-slash form-control' placeholder='Enter Password' value={password} onChange={(e)=> setPassword(e.target.value) }  />
        </div>
        <div className='form-button'>
             <p className='text-center'> not a user? please 
               <Link to="/register"> Register</Link>
             </p>
             <button type='submit' className='login-btn' onClick={loginHandler}>LOGIN</button>
        </div>
      </div>
    </div>
     <div className='hero'>
        <img src={Hero} alt='Hero Image'  width={'100%'} height={'515'} />
    </div>
  </div>
  )
}

export default Login
