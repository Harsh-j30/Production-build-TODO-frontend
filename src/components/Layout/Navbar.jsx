import React, {useEffect, useState} from 'react'
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {

     const [username, setUsername] = useState('');
     const navigate = useNavigate()
     // logout function
     const logoutHandler= ()=>{
        localStorage.removeItem("todoapp");
        toast.success(" Logout Successfully")
        navigate("/login");
     }

     //getting username from localstorage and set to navbar 
     useEffect(() => {
        const userData = JSON.parse(localStorage.getItem("todoapp"));
        console.log("Username data ==>", userData && userData.user.UserName);
        setUsername(userData && userData.user.UserName)
        }, []);


  return (
    <div>
      <nav className="navbar navbar-expand-lg  " > 
  <div className="container-fluid">
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo01" aria-controls="navbarTogglerDemo01" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarTogglerDemo01">

    <h4 className='user-name'>
        <i className="fa-solid fa-user-tie"></i>
        <i> Welcome <span>{username}! </span> </i>
    </h4>
      
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/home">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/todolist" >MyTodos</Link>
        </li>
        <li className="nav-item">
          <button className='nav-link' title='logout'  onClick={logoutHandler}>
            <i className="fa-solid fa-right-from-bracket fa-2x"></i>
          </button>
        </li>
      </ul>
     
    </div>
  </div>
</nav>
    </div>
  )
}

export default Navbar
