import React from 'react'

const Title = () => { 
  console.log("Rendering Title Component");
   
  // No change in props

  return (
    <> 
    <h2>Title : Memoization</h2>
    </>
  )
}

export default React.memo(Title)