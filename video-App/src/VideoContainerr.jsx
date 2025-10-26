import React, { useState } from 'react'
import VideoItems from './VideoItems'
import VideoData from "./video.json"
import Player from './Player'

const VideoContainerr =() => {

  let [state,setState]=useState(VideoData)
      console.log(state);

  let [video ,setvideo]=useState("http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4")
  let [title,setTitle]=useState("Big Buck Bunny")


  return (
    <>
    
    <main className='videoBlock'>
      <aside className='left'>
          <Player data={{video,title}} />
      </aside>
      <aside className='right'>
        {
          state.map((item)=>{
            return <VideoItems key={item.id} data={{item}}/>
          })
        }
          
      </aside>
      



    </main>
    </>
  )
}



export default VideoContainerr