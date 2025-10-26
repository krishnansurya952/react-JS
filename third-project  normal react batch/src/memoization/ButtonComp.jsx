import React from 'react'

const ButtonComp = (props) => {
  // console.log(props);
  let {children , incrFunc} = props
  console.log(`Rendering Button Component for ${children}`);
  
  return (
    <>
    <button onClick={incrFunc}>{children}</button>
    </>
  )
}

export default React.memo(ButtonComp)