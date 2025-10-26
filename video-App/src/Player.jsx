// import React from 'react'
import { useRef, useState } from 'react';

const Player = (props) => {
  console.log(props);
  console.log(props.data);

  let{video,title}= props.data
  let videoRef=useRef()

  let [play,setPlay]=useState(true)

  let [muteVideo,setMuteVideo]=useState(true)

  let playOrPause =()=>{
    if(play == true){
      videoRef.current.play()
    }else {
      videoRef.current.pause()
    }
    setPlay(!play)
  }

  let muteOrUnmute=()=>{
    videoRef.current.muted=muteVideo
    setMuteVideo(!muteVideo)
  }
  
  return (
    <>
    <h1>Video Player</h1>
    <video src={video}ref={videoRef} className='leftVideo' onClick={playOrPause}></video>
    <div>
    <h2>{title}</h2>
    <button onClick={()=>video.Ref.current.play()}>play</button>
    <button onClick={()=>video.Ref.current.pause()}>pause</button>
    <button onClick={muteOrUnmute}>{muteVideo?"Mute":"Unmute"}</button>
    </div>
    
    
    
    
    
    </>
  )
}

export default Player