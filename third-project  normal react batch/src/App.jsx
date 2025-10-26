//rafce 
import React from 'react'
import ComponentA from './lifecycle-methods/ComponentA'
import Product from './error-boundary/Product'
import ErrorBoundary from './error-boundary/ErrorBoundary'
import SideEffect from './fetchdata/SideEffect'
import DisplayUsers from './fetchdata/DisplayUsers'
import DisplayProduct from './fetchdata/DisplayProduct'
import Modal from './portals/Modal'
import { useState } from 'react'
import ParentComp from './memoization/ParentComp'
import MemoComp from './memoization/MemoComp'
import Todolist from './task/Todolist'
const App = () => {
    
  let [open , setOpen] = useState(false)
   
  let openModal = ()=>{
    setOpen(true)
  } 

  let closeModal = ()=>{
    setOpen(false)
  }

  return (
     <>
     {/* <ComponentA/> */}
     {/* <ErrorBoundary>
     <Product product="iphone" /> 
     <Product product="car"/>     
     </ErrorBoundary> */}
     {/* <SideEffect/> */}
     {/* <DisplayUsers/> */}
     {/* <DisplayProduct/> */}
     {/* <button onClick={openModal}>Open Modal</button>
     <Modal open={open} closeModal={closeModal}/> */}
     {/* <ParentComp/> */}
     {/* <MemoComp/> */}
     <Todolist/>
     </>
  )
}

export default App