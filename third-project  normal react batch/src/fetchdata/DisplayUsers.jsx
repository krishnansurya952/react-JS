import axios from "axios"
import { Fragment, useEffect , useState } from "react"

const DisplayUsers = () => {
   
  let [users , setUsers] = useState([])  

  //!axios ==> promise based library
  // npm i axios 

  useEffect(()=>{
    axios.get("https://api.github.com/users")   //returns a promise
    .then((response)=>{
       console.log(response);
       console.log(response.data); // [{..},{..},...]
      setUsers(response.data) //storing fetched data in state
         })

  },[])

  return (
     <>
     <h2>Users</h2>
       {
         users.map((value)=>{
             return (
              <Fragment key={value.id}>
                  <h2>{value.login}</h2>
                  <img src={value.avatar_url} />
              </Fragment>
             )
         })
       }
     </>
  )
  
}

export default DisplayUsers