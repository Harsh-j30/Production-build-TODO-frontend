import React,{useEffect ,useState} from 'react'
import Navbar from '../../components/Layout/Navbar'
import PopModal from '../../components/Layout/PopModal'
import TodoServices from '../../Services/TodoServices'
import Card from '../../components/Card/Card';
import Spinner from '../../components/Spinner';

    const Home = () => { 
    const [showModal,setShowModal] = useState(false)
    const [loading , setLoading] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')
    const [title,setTitle] = useState('')
    const [description,setDescription] =useState('')
    const [allTask,setAllTask] = useState([])
    
    //handle modal
    const openModalHandlar =()=>{
      setShowModal(true)
    }
  
      const handleSearch = (e)=>{
        const query = e.target.value;
        let filterList = allTask?.filter(item => item.title.toLowerCase().match(query.toLowerCase()));
        console.log("filtered list ===>",filterList)
        setSearchQuery(query);
        if(query && filterList.length >0){
          setAllTask(filterList  && filterList);
        }
        else{
          getUserTask();
        }

      }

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
     
      getUserTask();

    },[])
    

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="add-task">
          <h2>Your Task</h2>
          <input type='search' placeholder='Search Your task' value={(searchQuery)}  onChange={handleSearch}/>
          <button className='btn btn-primary' onClick={openModalHandlar}>
            Create Task <i className="fa-regular fa-calendar-plus"></i>
          </button>
        </div>
      
          {loading ?( <div className='d-flex justify-content-center align-items-center'> <Spinner />
      </div>) :( allTask && <Card allTask={allTask} getUserTask={getUserTask} />) }
          
        {/*  ============== modal =============*/ }
        <PopModal
            showModal={showModal} 
            setShowModal={setShowModal}
            title={title}
            setTitle={setTitle}
            description={description} 
            setDescription={setDescription} 
            getUserTask={getUserTask}/>
      </div>
    </>
  )
}

export default Home









