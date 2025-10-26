
import React, {useState} from 'react'

const FormValidation = () => {

    let [formData,setFormData]=useState({
        reqfield:"",
        email:"",
        password:"",
        confirmpass:"",
        url:"",
        digits:"",
        number:"",
        alphanum: "",
        textarea:"",
    })

    let {reqfield,email,password,confirmpass,url,digits,number,alphanum,textarea}=useState();

    let handleChange=(e)=>{
        let {name,value}= e.target
        setFormData({...formData,[name]:value})
    }


    let [errors,setErrors]=useState({})
    console.log(errors);




    let handleSubmit=(e)=>{
        e.preventDefault()

        let validationErrors={}

        if(reqfield == ""){
            //object name.keyname = value
            validationErrors.reqfield="*This field is mandatory"
        }




        //email
        let regexEmail=/\S+@\S+\.\S+/
        if(email ==""){
            validationErrors.email="* this field is madatory"

        }else if(!regexEmail.test(email)){
            validationErrors.email="This should be a valid email"
        }

        //password

        if(password==""){
            validationErrors.password="*This field is mandatory"
        }else if(password !=confirmpass){
            validationErrors.confirmpass="Password not matching"
        }

        //url

        let regexUrl=/^(?:http(s)?:\/\/)?[\w.-]+(?:\.[\w\.-]+)+[\w\-\._~:/?#[\]@!\$&'\(\)\*\+,;=.]+$/ 
            if(url ==""){
                validationErrors.url="*this field is mandatory"
            }else if(!regexUrl.test(url)){
                validationErrors.url="This should be a valid url"
            }

            //digits
            let regexDigit=/^[0-9]+$/
            if(digits ==""){
                validationErrors.digits="*This field is mandartory"
            }else if(!regexDigit.test(digits)){
                validationErrors.digits="It should be a number"
            }

            //number
            // let regexNumber=/^-?\d+:\.\d+)?$/
            // if(number ==""){
            //     validationErrors.number="*This field is mandatory"
            // }else if(!regexNumber.test(number)){
            //     validationErrors.number="It should be a number"
            // }




        setErrors(validationErrors)
    }


  return (
    <>
    <form className='w-1/3 ml-2'>
        <fieldset>
        <legend className='text-3xl font-bold text-red-800 border-b-[2px]'>Form Validation</legend>
        {/* Required field */}
        <section className="form-grop p-[1.5px] my-3">
            <label >Required Field</label>
            <div className="inp mt-2">
                <input type="text" 
                placeholder='required field'
                className='border bg-slate-50 p-2 w-full'
                name="reqfield" 
                value={reqfield}
                onChange={handleChange} />
                <div className="form-error text-red-600"> 
                    {errors.email && <span>{errors.email}</span>}
                </div>
            </div>
        </section>

        {/* email */}
        <section className="form-grop p-[1.5px] my-3">
            <label >Email</label>
            <div className="inp mt-2">
                <input type="text" 
                placeholder='Enter email'
                className='border bg-slate-50 p-2 w-full'
                name="email" value={email}
                onChange={handleChange} />
                <div className="form-error text-red-600"> 
                    {errors.email && <span>{errors.email}</span>}
                </div>
            </div>
        </section>

        {/* password */}
        <section className="form-grop p-[1.5px] my-3">
            <label >Password</label>
            <div className="inp mt-2">
                <input type="password"
                 placeholder='Enter password' 
                 className='border bg-slate-50 p-2 w-full'
                 name="password" value={password}
                 onChange={handleChange}/>

            </div>
            <div className="form-error text-red-600"> 
                    {errors.password && <span>{errors.password}</span>}
                </div>

            {/* confirm password */}
            <div className="inp mt-2">
                <input type="password" 
                placeholder='Confirm password'
                className='border bg-slate-50 p-2 w-full' 
                name="confirmpass" value={confirmpass}
                onChange={handleChange}/>
                <div className="form-error text-red-600"> 
                    {errors.confirmpass&& <span>{errors.confirmpass}</span>}
                </div>
                
            </div>
        </section>

        {/* URL */}
        <section className="form-grop p-[1.5px] my-3">
            <label >Url</label>
            <div className="inp mt-2">
                <input type="text" 
                placeholder='Enter url' 
                className='border bg-slate-50 p-2 w-full'
                name="url" value={url}
                onChange={handleChange}/>
            </div>
        </section>

    {/* Digit */}
        <section className="form-grop p-[1.5px] my-3">
            <label >Digits</label>
            <div className="inp mt-2">
                <input type="text" 
                placeholder='Enter Digits' 
                className='border bg-slate-50 p-2 w-full'
                name="digits" value={digits}
                onChange={handleChange} />
            </div>
        </section>

        {/* number */}
        <section className="form-grop p-[1.5px] my-3">
            <label >Number</label>
            <div className="inp mt-2">
                <input type="text" 
                placeholder='Enter number'
                className='border bg-slate-50 p-2 w-full'
                name="number" value={number}
                onChange={handleChange} />
            </div>
        </section>

        {/* alphanumeric */}
        <section className="form-grop p-[1.5px] my-3">
            <label >Email</label>
            <div className="inp mt-2">
                <input type="text" 
                placeholder='Enter Alphanumeric' 
                className='border bg-slate-50 p-2 w-full'
                name="alphanum" value={alphanum}
                onChange={handleChange}  />
            </div>
        </section>

        {/* text Area */}
        <section className="form-grop p-[1.5px] my-3">
            <label >TextArea</label>
            <div className="inp mt-2">
                <textarea rows={6} cols={30} className='border bg-slate-50 p-2 w-full'
                name="textarea" value={textarea}
                onChange={handleChange}
                ></textarea>
                
                  </div>
        </section>

        <section className="form-grop p-[1.5px] my-3">
            <button className='rounded-sm bg-amber-800 text-white px-4 py-1' onClick={handleSubmit}>Sumbit    </button> 
            <button className="rounded-sm bg-green-800 text-white px-4 py-1">    Reset</button>
        </section>



        </fieldset>
    </form>
    
    
    </>
  )
}

export default FormValidation