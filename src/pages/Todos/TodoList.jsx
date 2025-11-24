import React, { useState, useEffect } from 'react'
import Navbar from '../../components/Layout/Navbar'
import TodoServices from '../../Services/TodoServices'
import Spinner from '../../components/Spinner'

const TodoList = () => {
  
  const [todoStatus,setTodoStatus]=useState('')
  const [filteredTask, setFilteredTask] = useState([])
  const [loading , setLoading] = useState(false)
  const [allTask,setAllTask] = useState([])

   //get user task
     const userData = JSON.parse(localStorage.getItem("todoapp"))
     const id = userData && userData.user.Id 

      const getUserTask = async()=> {
         setLoading(true);
        try{
          const {data} = await TodoServices.getAllTodo(id);
          setLoading(false);
         // console.log(data)
          setAllTask(data.todos);
        }
        catch(error)
        {
          setLoading(false);
          console.log(error);
        }
      };
    useEffect( () => {
     const incomplete = allTask.filter(item =>item.isCompleted === false)
     const completed = allTask.filter(item =>item.isCompleted === true)
      getUserTask();
      if(todoStatus === "incomplete"){
        setFilteredTask(incomplete)
      }
      else if(todoStatus === "completed"){
        setFilteredTask(completed)
      }

    },[todoStatus])

  return (
    <>
      <Navbar />
      <div className='filter-container'>
        <h4> Filter Todos by </h4>
        <div className='filter-group'>
          <select className='form-select' onChange={(e)=> setTodoStatus(e.target.value)}>
            <option selected >Select Status</option>
            <option value='incomplete'>Incomplete</option>
            <option value='completed'>Complete</option>
          </select>
        </div>
      </div>
      {/* ======================================================== */}
     {loading &&  <div className='d-flex justify-content-center align-items-center'> <Spinner />
      </div>}

      <div className="card-container">
      { filteredTask?.length === 0 ?(<h1 className='no-task'> No Task Found</h1> ): (filteredTask.map((task, i) => (
          
          <div key={task._id}>
            <div className='card boarder-primary mb-3 mt-3' style={{ maxWidth: '18rem' }}>
              <div className='card-header'>
                <div className='chead'>
                  <h6>{task?.title.substring(0, 10)}</h6>
                  <h6 className={task.isCompleted ? "task-cmp" : "task-inc"}>
                    {task.isCompleted ? "Completed" : "Incompleted"}
                  </h6>
                </div>
              </div>

              <div className='card-body'>
                <h6 style={{ fontWeight: 'bold' }}>{task.title}</h6>
                <p className='card-text'>{task.description}</p>
                <h6>Date: {task.createdAt.substring(0, 10)}</h6>
              </div>

           </div>
         </div>
        )) ) }

     </div>
    </>
  )
}

export default TodoList
