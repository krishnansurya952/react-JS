import React from 'react'
// import {TiEye} from "react-icons/ti"

const VideoItems = (props) => {
  console.log(props);


  let {thumbnailUrl,views}=props.data.item
  


  return (
    <main className='videoItem'>
      <div className='rightImageContainer'>
        <img src={thumbnailUrl} className='rightimg' />
        

      </div>
      {/* <h3><TiEye/>{views}</h3> */}




    </main>
  )
}

export default VideoItems