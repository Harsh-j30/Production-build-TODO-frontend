// import React,{useState} from 'react'
// import EditTodo from '../EditTodo'

// const Card = ({allTask}) => {
//     const [showModal,setShowModal] = useState(false)

//     const handleEdit = () =>{
//         setShowModal(true);
//     }


//   return (
//     <>
//        {
//         allTask.map((task,i)=>(
//             <> 
//            <div className='card boarder-primary mb-3 mt-3' style={{maxWidth:'18rem'}} key={i}> 
//                 <div className='card-header'>
//                     <div className='chead'>
//                         <h6>{task?.title.substring(0,10)}</h6>
//                         <h6 className={task.isCompleted === true ? "task-cmp" : 'task-inc'}> 
//                             {task.isCompleted === true ? "Completed" : "Incompleted"} 
//                         </h6>
//                     </div>
//                 </div>

//                 <div className='card-body'>
//                     <h6 style={{fontWeight:'bold'}}>{task.title}</h6>
//                     <p className='card-text'>{task.description}</p>
//                     <h6>Date:{task.createdAt.substring(0,10)}</h6>
//                 </div>

//                 <div className="card-footer bg-transparent border-primary">
//                     <button className='btn btn-warning' title="Edit Task" onClick={handleEdit()}>
//                        <i class="fa-regular fa-pen-to-square"></i>
//                     </button>
//                     <button className='btn btn-danger ms-2' title="Delete Task">
//                        <i className="fa-regular fa-trash-can"></i>
//                     </button>
//                 </div>
                 
//             </div>
//             <div>
//                 { showModal && <EditTodo task={task} setShowModal={setShowModal} />}
//             </div>
//             </>
//         ))
//        }
//     </>
//   )
// }

// export default Card

import React, { useState } from 'react'
import EditTodo from '../EditTodo'
import TodoServices from '../../Services/TodoServices'
import toast from 'react-hot-toast'

const Card = ({ allTask, getUserTask }) => {
  const [showModal, setShowModal] = useState(false)
  const [selectedTask, setSelectedTask] = useState(null)

  const handleEdit = (task) => {
    setSelectedTask(task)   // store the task user clicked
    setShowModal(true)      // open modal
  }
  const handleDelete = async(id)=>{
      try{
        await TodoServices.deleteTodo(id);
        toast.success("Task Deleted Successfully")
        getUserTask()
      }
      catch(error)
      {
        console.log(error)
        toast.error(error.response?.data?.message || "Something went wrong")

      }
  }


  return (
    <>
    <div className="card-container">
      {  allTask.map((task, i) => (
          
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

              <div className="card-footer bg-transparent border-primary">
                <button
                  className='btn btn-warning'
                  title="Edit Task"
                  onClick={() => handleEdit(task)}  // pass the clicked task
                >
                  <i className="fa-regular fa-pen-to-square"></i>
                </button>

                <button className='btn btn-danger ms-2' title="Delete Task"onClick={() => handleDelete(task._id)} > 
                  <i className="fa-regular fa-trash-can"></i>
                </button>
              </div>

            </div>
          </div>
        ))}
    
      {  showModal && selectedTask && (
          <EditTodo task={selectedTask} setShowModal={setShowModal} getUserTask={getUserTask} />
          
        )}
     </div>
    </>
  )
  }

export default Card
