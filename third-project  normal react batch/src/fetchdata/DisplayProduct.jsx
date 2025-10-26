import axios from "axios"
import { Fragment, useEffect , useState } from "react" 
const DisplayProduct = () => {
    let [products , setProducts] = useState([])
     
    let getData =async ()=>{
        // let response =await axios.get("https://fakestoreapi.com/products")  // returns a promise
        // console.log(response);
        // let {data} = response 

        let {data} = await axios.get("https://fakestoreapi.com/products")
        console.log(data); // [{..},{..},..]
        setProducts(data)
    }
   
    useEffect(()=>{
       getData()
    }, [])

  return (
       <>
       <h2>Products</h2>
       {
        products.map((item)=>{
           return (
            <Fragment key={item.id}>
                <h2>{item.title}</h2>
                <img src={item.image} />
            </Fragment>
           )
        })
       }
       </>
  )
}

export default DisplayProduct

