import React, { Component } from 'react'
class ErrorBoundary extends Component {
     constructor(props){
          super(props)

          this.state = {
            isError : false  //false => represents no error
          }
       } 

       static getDerivedStateFromError(error) {
           //Helps to display a fallBack UI 
          return {
            isError : true   //true => there is an error 
          }
     } 
      componentDidCatch(error, info){
            // Display the info or error
            console.log(error , info);
             
      }

 render() {
     if(this.state.isError === true){
        return <h1>Something went wrong... Try again later</h1>
     } else {
        return this.props.children  
     }
  }
}  

export default ErrorBoundary