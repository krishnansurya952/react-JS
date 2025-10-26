//mam code
import React, { useState } from "react";

const FormValidation = () => {
     
  let [formData , setFormData] = useState({
     reqfield : "",
     email : "",
     password : "",
     confirmpass : "",
     url : "",
     digits : "",
     number : "",
     alphanum : "",
     textarea : ""
  })

  let {reqfield , email , password , confirmpass , url , digits ,number, alphanum, textarea} = formData

  let handleChange = (e)=>{
      let {name , value} = e.target 
      setFormData({...formData , [name]:value})
  }  

    let [errors , setErrors]  = useState({}) 
    console.log(errors);
    

    let handleSubmit = (e)=>{
        e.preventDefault()

        let validationErrors = {} 

        //reqfield 
        if(reqfield == ""){
          //objectname.keyname = value
          validationErrors.reqfield = "*This field is mandatory"
        }

        //email 
        //! regex.test(string)    
        let regexEmail = /\S+@\S+\.\S+/ 
        if(email == ""){
          validationErrors.email = "*This field is mandatory"
        } else if(!regexEmail.test(email)){
          validationErrors.email = "This should be a valid email"  
        } 

        //password 
        if(password == ""){
          validationErrors.password = "*This field is mandatory"
        } 

        //confirmpass
        if(confirmpass == ""){
          validationErrors.confirmpass = "*This field is mandatory"
        } else if(password != confirmpass){
          validationErrors.confirmpass = "Password not matching"
        }  

        //url
        let regexUrl = /^(?:http(s)?:\/\/)?[\w.-]+(?:\.[\w\.-]+)+[\w\-\._~:/?#[\]@!\$&'\(\)\*\+,;=.]+$/  
        if(url == ""){
          validationErrors.url = "*This field is mandatory"
        } else if(!regexUrl.test(url)){
          validationErrors.url = "This should be a valid url"
        }

        //digits 
        let regexDigit = /^[0-9]+$/ 
         if(digits == ""){
          validationErrors.digits = "*This field is mandatory"
        } else if(!regexDigit.test(digits)){
          validationErrors.digits = "It should be a number and no decimals"
        }

       //number
        let regexNumber = /^-?\d+(?:\.\d+)?$/
        if(number == ""){
         validationErrors.number = "*This field is mandatory"
        } else if(!regexNumber.test(number)){
         validationErrors.number = "It should be a number"
       }  

       //alphanum 
       if(alphanum == ""){
        validationErrors.alphanum = "*This field is mandatory"
       }

       //textarea 
       if(textarea == ""){
        validationErrors.textarea = "*This field is mandatory"
       }


        setErrors(validationErrors) 
        // setFormData
    }

    let handleReset=(e)=>{
      e.preventDefault()
      setFormData({
        reqfield : "",
     email : "",
     password : "",
     confirmpass : "",
     url : "",
     digits : "",
     number : "",
     alphanum : "",
     textarea : ""
        



      })
    }



  return (
    <>
      <form className="w-1/4 ml-2">
        <legend
          className="text-3xl font-bold text-red-800 border-b-[3.5px]"
        >
          Form Validation
        </legend>

        {/* REQUIRED FIELD */}
        <section className="form-group p-[1.5px] my-3">
          <label>Required Field</label>
          <div className="inp mt-2">
            <input
              type="text"
              placeholder="required field"
              className="border bg-slate-50 p-2 w-full"
              name="reqfield"
              value={reqfield}
              onChange={handleChange}
            />
            <div className="form-error text-red-600 text-sm">
              {errors.reqfield && <span>{errors.reqfield}</span>}
            </div>
          </div>
        </section>

        {/* EMAIL */}
        <section className="form-group p-[1.5px] my-3">
          <label>Email</label>
          <div className="inp mt-2">
            <input
              type="text"
              placeholder="Enter email"
              className="border bg-slate-50 p-2 w-full"
              name="email"
              value={email}
              onChange={handleChange}
            />
             <div className="form-error text-red-600 text-sm">
              {errors.email && <span>{errors.email}</span>}
            </div>
          </div>
        </section>

        {/* PASSWORD */}
        <section className="form-group p-[1.5px] my-3">
          <label>Password</label>
          <div className="inp mt-2">
            <input
              type="password"
              placeholder="Enter password"
              className="border bg-slate-50 p-2 w-full"
              name="password"
              value={password}
              onChange={handleChange}
            />
             <div className="form-error text-red-600 text-sm">
              {errors.password && <span>{errors.password}</span>}
            </div>
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="inp mt-3">
            <input
              type="password"
              placeholder="Confirm password"
              className="border bg-slate-50 p-2 w-full"
              name="confirmpass"
              value={confirmpass}
              onChange={handleChange}
            />
             <div className="form-error text-red-600 text-sm">
              {errors.confirmpass && <span>{errors.confirmpass}</span>}
            </div>
          </div>
        </section>

        {/* URL */}
        <section className="form-group p-[1.5px] my-3">
          <label>Url</label>
          <div className="inp mt-2">
            <input
              type="text"
              placeholder="Enter url"
              className="border bg-slate-50 p-2 w-full"
              name="url"
              value={url}
              onChange={handleChange}
            />
             <div className="form-error text-red-600 text-sm">
              {errors.url && <span>{errors.url}</span>}
            </div>
          </div>
        </section>

        {/* DIGITS */}
        <section className="form-group p-[1.5px] my-3">
          <label>Digits</label>
          <div className="inp mt-2">
            <input
              type="text"
              placeholder="Enter digits"
              className="border bg-slate-50 p-2 w-full"
              name="digits"
              value={digits}
              onChange={handleChange}
            />
            <div className="form-error text-red-600 text-sm">
              {errors.digits && <span>{errors.digits}</span>}
            </div>
          </div>
        </section>

        {/* NUMBER */}
        <section className="form-group p-[1.5px] my-3">
          <label>Number</label>
          <div className="inp mt-2">
            <input
              type="text"
              placeholder="Enter number"
              className="border bg-slate-50 p-2 w-full"
              name="number"
              value={number}
              onChange={handleChange}
            />
            <div className="form-error text-red-600 text-sm">
              {errors.number && <span>{errors.number}</span>}
            </div>
          </div>
        </section>

        {/* ALPHANUMERIC */}
        <section className="form-group p-[1.5px] my-3">
          <label>Alphanumeric</label>
          <div className="inp mt-2">
            <input
              type="text"
              placeholder="Enter alphanumeric"
              className="border bg-slate-50 p-2 w-full"
              name="alphanum"
              value={alphanum}
              onChange={handleChange}
            />
             <div className="form-error text-red-600 text-sm">
              {errors.alphanum && <span>{errors.alphanum}</span>}
            </div>
          </div>
        </section>

        {/* TEXTAREA */}
        <section className="form-group p-[1.5px] my-3">
          <label>Textarea</label>
          <div className="inp">
            <textarea
              rows={6}
              cols={30}
              className="border bg-slate-50 p-2 w-full"
              name="textarea"
              value={textarea}
              onChange={handleChange}
            ></textarea>
             <div className="form-error text-red-600 text-sm">
              {errors.textarea && <span>{errors.textarea}</span>}
            </div>
          </div>
        </section>

        {/* BUTTON */}
        <section className="form-group p-[1.5px] my-3">
          <button className="rounded-sm bg-red-800 text-white px-4 py-1" onClick={handleSubmit}>
            Submit
          </button>
          <button className="rounded-sm bg-green-600 text-white px-4 py-1 ms-1" onClink={handleReset}> Reset
          </button>
        </section>
      </form>
    </>
  );
};

export default FormValidation;



 






















// import React, {useState} from 'react'

// const FormValidation = () => {

//     let [formData,setFormData]=useState({
//         reqfield:"",
//         email:"",
//         password:"",
//         confirmpass:"",
//         url:"",
//         digits:"",
//         number:"",
//         alphanum: "",
//         textarea:"",
//     })

//     let {reqfield,email,password,confirmpass,url,digits,number,alphanum,textarea}=useState();

//     let handleChange=(e)=>{
//         let {name,value}= e.target
//         setFormData({...formData,[name]:value})
//     }


//     let [errors,setErrors]=useState({})
//     console.log(errors);




//     let handleSubmit=(e)=>{
//         e.preventDefault()

//         let validationErrors={}

//         if(reqfield == ""){
//             //object name.keyname = value
//             validationErrors.reqfield="*This field is mandatory"
//         }




//         //email
//         let regexEmail=/\S+@\S+\.\S+/
//         if(email ==""){
//             validationErrors.email="* this field is madatory"

//         }else if(!regexEmail.test(email)){
//             validationErrors.email="This should be a valid email"
//         }

//         //password

//         if(password==""){
//             validationErrors.password="*This field is mandatory"
//         }else if(password !=confirmpass){
//             validationErrors.confirmpass="Password not matching"
//         }

//         //url

//         let regexUrl=/^(?:http(s)?:\/\/)?[\w.-]+(?:\.[\w\.-]+)+[\w\-\._~:/?#[\]@!\$&'\(\)\*\+,;=.]+$/ 
//             if(url ==""){
//                 validationErrors.url="*this field is mandatory"
//             }else if(!regexUrl.test(url)){
//                 validationErrors.url="This should be a valid url"
//             }

//             //digits
//             let regexDigit=/^[0-9]+$/
//             if(digits ==""){
//                 validationErrors.digits="*This field is mandartory"
//             }else if(!regexDigit.test(digits)){
//                 validationErrors.digits="It should be a number"
//             }

//             //number
//             // let regexNumber=/^-?\d+:\.\d+)?$/
//             // if(number ==""){
//             //     validationErrors.number="*This field is mandatory"
//             // }else if(!regexNumber.test(number)){
//             //     validationErrors.number="It should be a number"
//             // }




//         setErrors(validationErrors)
//     }


//   return (
//     <>
//     <form className='w-1/3 ml-2'>
//         <fieldset>
//         <legend className='text-3xl font-bold text-red-800 border-b-[2px]'>Form Validation</legend>
//         {/* Required field */}
//         <section className="form-grop p-[1.5px] my-3">
//             <label >Required Field</label>
//             <div className="inp mt-2">
//                 <input type="text" 
//                 placeholder='required field'
//                 className='border bg-slate-50 p-2 w-full'
//                 name="reqfield" 
//                 value={reqfield}
//                 onChange={handleChange} />
//                 <div className="form-error text-red-600"> 
//                     {errors.email && <span>{errors.email}</span>}
//                 </div>
//             </div>
//         </section>

//         {/* email */}
//         <section className="form-grop p-[1.5px] my-3">
//             <label >Email</label>
//             <div className="inp mt-2">
//                 <input type="text" 
//                 placeholder='Enter email'
//                 className='border bg-slate-50 p-2 w-full'
//                 name="email" value={email}
//                 onChange={handleChange} />
//                 <div className="form-error text-red-600"> 
//                     {errors.email && <span>{errors.email}</span>}
//                 </div>
//             </div>
//         </section>

//         {/* password */}
//         <section className="form-grop p-[1.5px] my-3">
//             <label >Password</label>
//             <div className="inp mt-2">
//                 <input type="password"
//                  placeholder='Enter password' 
//                  className='border bg-slate-50 p-2 w-full'
//                  name="password" value={password}
//                  onChange={handleChange}/>

//             </div>
//             <div className="form-error text-red-600"> 
//                     {errors.password && <span>{errors.password}</span>}
//                 </div>

//             {/* confirm password */}
//             <div className="inp mt-2">
//                 <input type="password" 
//                 placeholder='Confirm password'
//                 className='border bg-slate-50 p-2 w-full' 
//                 name="confirmpass" value={confirmpass}
//                 onChange={handleChange}/>
//                 <div className="form-error text-red-600"> 
//                     {errors.confirmpass&& <span>{errors.confirmpass}</span>}
//                 </div>
                
//             </div>
//         </section>

//         {/* URL */}
//         <section className="form-grop p-[1.5px] my-3">
//             <label >Url</label>
//             <div className="inp mt-2">
//                 <input type="text" 
//                 placeholder='Enter url' 
//                 className='border bg-slate-50 p-2 w-full'
//                 name="url" value={url}
//                 onChange={handleChange}/>
//             </div>
//         </section>

//     {/* Digit */}
//         <section className="form-grop p-[1.5px] my-3">
//             <label >Digits</label>
//             <div className="inp mt-2">
//                 <input type="text" 
//                 placeholder='Enter Digits' 
//                 className='border bg-slate-50 p-2 w-full'
//                 name="digits" value={digits}
//                 onChange={handleChange} />
//             </div>
//         </section>

//         {/* number */}
//         <section className="form-grop p-[1.5px] my-3">
//             <label >Number</label>
//             <div className="inp mt-2">
//                 <input type="text" 
//                 placeholder='Enter number'
//                 className='border bg-slate-50 p-2 w-full'
//                 name="number" value={number}
//                 onChange={handleChange} />
//             </div>
//         </section>

//         {/* alphanumeric */}
//         <section className="form-grop p-[1.5px] my-3">
//             <label >Email</label>
//             <div className="inp mt-2">
//                 <input type="text" 
//                 placeholder='Enter Alphanumeric' 
//                 className='border bg-slate-50 p-2 w-full'
//                 name="alphanum" value={alphanum}
//                 onChange={handleChange}  />
//             </div>
//         </section>

//         {/* text Area */}
//         <section className="form-grop p-[1.5px] my-3">
//             <label >TextArea</label>
//             <div className="inp mt-2">
//                 <textarea rows={6} cols={30} className='border bg-slate-50 p-2 w-full'
//                 name="textarea" value={textarea}
//                 onChange={handleChange}
//                 ></textarea>
                
//                   </div>
//         </section>

//         <section className="form-grop p-[1.5px] my-3">
//             <button className='rounded-sm bg-amber-800 text-white px-4 py-1' onClick={handleSubmit}>Sumbit    </button> 
//             <button className="rounded-sm bg-green-800 text-white px-4 py-1">    Reset</button>
//         </section>



//         </fieldset>
//     </form>
    
    
//     </>
//   )
// }

// export default FormValidation