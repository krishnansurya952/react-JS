import React, { Component } from 'react'

 class ComponentB extends Component { 
    //!Mounting Phase 

    //    constructor(props){
    //     super(props) 

    //     this.state = {
    //         subject : "Reactjs"
    //     }
    //     console.log("ComponentB constructor");
        
    //    }   
    //  static getDerivedStateFromProps(props,state){
    //           console.log("ComponentB getDerivedStateFromProps");
    //           return null
    //       } 

    //     componentDidMount(){
    //         console.log("ComponentB componentDidMount");            
    //     }
         
          //! Unmounting Phase 
          
            componentWillUnmount(){
                console.log("ComponentB componentWillUnmount");
                
            }


  render() {
    console.log("ComponentB render");
         return (
        <div>ComponentB</div>
        )
    }
}

export default ComponentB