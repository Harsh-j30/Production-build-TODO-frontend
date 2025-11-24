import React,{useState} from 'react'
import { Link , useNavigate} from 'react-router-dom'
import "./Authstyle.css"
import AuthServices from '../../Services/AuthServices'
import toast from 'react-hot-toast'
import Hero from "../../assets/images/hero1.jpg"

const Register = () => {

    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')
    const [username,setUsername] = useState('')
  
    const navigate = useNavigate()
    //register  function
  
    const registerHandler = async(e)=> {
  
                try{
                    e.preventDefault();
                    const data = {username,email,password}
                    const res = await AuthServices.registerUser(data)
                    toast.success(res.data.message)
                    navigate("/login")
                    localStorage.setItem("todoapp" , JSON.stringify(res.data))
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
    <>
   <div className='test-container'>
     <div className='form-container'>
      <div className="form">
        <div className='user'>
            <i className='fa-solid fa-circle-user'> </i>
        </div>
        <div className='mb-3'>
            <input type="text" className='form-control'  placeholder='Enter Username' value={username} onChange={(e)=> setUsername(e.target.value)} />
            <input type="email" className='form-control'  placeholder='Enter Email' value={email} onChange={(e)=> setEmail(e.target.value)} />
            <input type="password" className='form-control' placeholder='Enter Password' value={password} onChange={(e)=> setPassword(e.target.value) }  />
        </div>
        <div className='form-button'>
             <p className='text-center'>  already user ? please 
               <Link to="/login"> Login</Link>
             </p>
             <button type='submit' className='login-btn' onClick={registerHandler}>REGISTER</button>
        </div>
      </div>
    </div>
     <div className='hero'>
          <img src={Hero} alt='Hero Image'  width={'100%'} height={'515'} />
      </div>
  </div>  
 </>
  )
}

export default Register
