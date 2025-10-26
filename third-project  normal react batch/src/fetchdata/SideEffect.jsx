import { useState , useEffect} from "react"

const SideEffect = () => {
    let [count , setCount] = useState(0)
    let [number , setNumber] = useState(0)

    //! useEffect() is used to make use of side effect
    // useEffect(callbackfunc, array of depenedncy)

    //!useEffect with empty array of dependency acts like componentDidMount(). 
    // useEffect(()=>{
    //     console.log("useEffect getting invoked after rendering jsx");
    //  }, [])

    //! useEffect with some value of dependency acts like componentDidUpdate(). 
    useEffect(()=>{
        console.log("useEffect getting invoked after rendering jsx");
     }, [count]) 

  return (
    <>
    <h2>Count : {count}</h2>
    <button onClick={()=>setCount(count+1)}>Incr count</button>
    <h2>Number : {number}</h2>
    <button onClick={()=>setNumber(number+1)}>Incr number</button>
    </>
  )
}

export default SideEffect