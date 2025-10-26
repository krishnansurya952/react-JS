//rcc

import React, { Component } from 'react'
import ComponentB from './ComponentB';

 class ComponentA extends Component { 
    //!Mounting Phase 

       constructor(props){
        super(props) 

        this.state = {
            subject : "Reactjs"
        }
        // Best place to initialise state & to bind this keyword
        // Do not code anything related to  side effects ex. http request 
        console.log("ComponentA constructor");
        
       }   


       static getDerivedStateFromProps(props,state){
              // Rarely used method 
              // Change in state because of props 
              // This method returns an object or null 
          // Do not code anything related to  side effects ex. http request 
              console.log("ComponentA getDerivedStateFromProps");
              return null
          } 

        componentDidMount(){
            //! This method gets invoked after render method and only "once". 
            //! Can code related to side effects. ex.http request
            console.log("ComponentA componentDidMount");            
        }
      
        //! Updating Phase 

        shouldComponentUpdate(){
          //Decides whetherb the component should be updated or not 
          // Do not code anything related to  side effects ex. http request 
          console.log("ComponentA shouldComponentUpdate");
          return true 
        } 

        getSnapshotBeforeUpdate(){
            // Rarely used method 
          // Do not code anything related to  side effects ex. http request 
          // Either returns a value or null 
          console.log("ComponentA getSnapshotBeforeUpdate");
          
          return null
        }  

        componentDidUpdate(){
          //! This method gets invoked after each re-rendering of component.
            //! Can code related to side effects. ex.http request
            console.log("ComponentA componentDidUpdate");
            
        } 

        changeSubject = ()=>{
          this.setState({subject : "Nodejs"})
        }



  render() {
    console.log("ComponentA render");
    
        // Do not code anything related to  side effects ex. http request 
         return (
          <>
          <h2>ComponentA</h2>
          {
            this.state.subject == "Reactjs" ? 
            <ComponentB/> : <></>
          }
           <h2>{this.state.subject}</h2>
           <button onClick={this.changeSubject}>Change subject</button>
          </>
        )

  }
}

export default ComponentA