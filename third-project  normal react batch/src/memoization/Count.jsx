import React from 'react'

const Count = (props) => {
    // console.log(props);
 
    let {count , text} = props
    console.log(`Rendering Count Component for ${text}`);
    //! Pure Component 
  return (
     <>
     <h2> {count}-- {text}</h2>
     </>
  )
}

export default React.memo(Count)  

//Pure Function

// let add = (a,b)=>{
//      return a+b
// }

// add(4,3)