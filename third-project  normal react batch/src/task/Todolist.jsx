import React, { Fragment, useState } from 'react'

const Todolist = () => {
     
    let [data , setData] = useState("") // Stores one single task 
    let [task , setTask] = useState([])  // To store multiple task together 

    let handleChange = (e)=>{
        setData(e.target.value)
    } 

    
      let addTask = (e)=>{
        e.preventDefault() 
      if(data == ""){
            alert("Please enter some task")
        }  else {
            setTask([...task , data]) 
            setData("")
        }

    }

    console.log("task", task);  // ["task1", "task2", "task3"]

    let handleDelete = (x)=>{ // x=> index of the task to be deleted => x=1
        //! filter() is an array method & it returns a new array    
        let updatedArr = task.filter((value, index)=> x!=index) //1!=0 ,1!=1, 1!=2
        console.log(updatedArr); // ["task1" , "task3"]
        setTask(updatedArr)
    }

  return (
    <>
    <h3>Todolist</h3>
    <form onSubmit={addTask}>
    <input type="text" 
    placeholder='Add task' 
    value={data} 
    onChange={handleChange}/>
     <button>+</button>
    </form>
    {
        task.map((value , index)=>{
          return (
            <Fragment key={index}>
                <h3>{value}</h3> 
                <button onClick={()=>handleDelete(index)}>Delete</button>
            </Fragment>
          )
        })
    }
    </>
  )
}

export default Todolist


