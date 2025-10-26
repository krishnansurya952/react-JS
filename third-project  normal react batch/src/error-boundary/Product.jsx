import React from 'react'

const Product = (props) => {
    console.log(props);
    let {product} = props  

      if(product == "iphone"){
           throw new Error("This product is not available")
      }

 return (
    <>
     <h2>Product : {product}</h2>  
    </>
  )
}

export default Product  