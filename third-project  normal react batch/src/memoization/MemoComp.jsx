import React, { useMemo, useState } from 'react'

const MemoComp = () => {
    let [count1 , setCount1] = useState(0)
    let [count2 , setCount2] = useState(0)

    let incrCount1 = ()=>{
        setCount1(count1 +1)
    }

    let incrCount2 = ()=>{
        setCount2(count2 + 1)
    }  
       //! useMemo() is used to memoize a value 
       //useMemo(callbackfunc , array of dependency)

    // let isEven = ()=>{
    //      let i = 0 
    //       while(i < 2000000000){
    //         i++
    //       }
    //     return count1 % 2 == 0
    // }    

    let isEven = useMemo(()=>{
        let i = 0 
        while(i < 2000000000){
          i++
        }
      return count1 % 2 == 0   //true or false (Returned value is memoized)
    }, [count1])

  return (
    <>
    <button onClick={incrCount1}>Count1 -- {count1}</button>
    <span>{isEven ? "Even" : "Odd"}</span> <br />
    <button onClick={incrCount2}>Count2 -- {count2}</button>
    </>
  )
}

export default MemoComp