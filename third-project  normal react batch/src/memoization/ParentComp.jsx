import React, { useCallback, useState } from 'react'
import Title from './Title'
import Count from './Count'
import ButtonComp from './ButtonComp'

const ParentComp = () => { 
    let [marks , setMarks] = useState(80)
    let [percent , setPercent] = useState(75)  

    //! useCallback() is used to memoize a function. 
    // useCallback(callbackfunc , array of dependency)

    // let incrMarks = ()=>{
    //     setMarks(marks + 1)
    // } 

    let incrMarks = useCallback(()=>{
        setMarks(marks + 1)
    },[marks]) 

    // let incrPercent = ()=>{  
    //     setPercent(percent + 1)
    // }

    let incrPercent = useCallback(()=>{
        setPercent(percent+1)
    },[percent])
  
    
  return (
     <>
     <Title/>
     <Count count={marks} text="Marks"/> 
     <ButtonComp incrFunc={incrMarks}>Increase marks</ButtonComp>  
     <Count count={percent} text="Percent"/>
     <ButtonComp incrFunc={incrPercent}>Increase percent</ButtonComp>
     </>
  )
}

export default ParentComp