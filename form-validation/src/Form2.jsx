import React, { useState } from "react"
const Form2=()=>{

    let [formData,setFormData]=useState({
        minLength:"",
        maxLength:"",
        rangeLength:"",
        minValue:"",
        maxValue:"",
        rangeValue:""
    })
    
    let{minLength,maxLength,rangeLength,minValue,maxValue,rangeValue}=formData

    let handleChange=(e)=>{
        let{name,value}=e.target
        setFormData({...formData,[name]:value})
    }
    let [errors,setErrors]=useState({})

    let handleSubmit=(e)=>{
        e.preventDefault()

        let validationErrors={}
        if(minLength == ""){
            validationErrors.minLength="*This field is mandatory"
        }else if(minLength.length<7){
            validationErrors.minLength="Enter min 7 character"

        }

        if(maxLength == ""){
            validationErrors.maxLength="*This field is mandatory"
        }else if(maxLength.length>7){
            validationErrors.maxLength="Enter max 7 character"
        }

        if(rangeLength==""){
            validationErrors.rangeLength="*This field mandatory"
        }else if(rangeLength.length<7 || rangeLength.length>15){
            validationErrors.rangeLength="enter range 7-15"

        }

        if(minValue==""){
            validationErrors.minValue="*This is Mandatory"
        }else if(minValue <18){
            validationErrors.minValue="Min value should be 18"
        }

        if(maxValue==""){
            validationErrors.maxValue="*This is Mandatory"
        }else if(maxValue>35){
            validationErrors.maxValue="Max value should be 35"
        }

        if(rangeValue==""){
            validationErrors.rangeValue="*This is Mandatory"
        }else if(rangeValue<18 || rangeValue>35){
            validationErrors.rangeValue="Value should be between 18-35 "
        }

        setErrors(validationErrors)

        validationErrors=={}  && setFormData({
            minLength:"",
        maxLength:"",
        rangeLength:"",
        minValue:"",
        maxValue:"",
        rangeValue:""


        })

        let handleReset=(e)=>{
            e.preventDefault()
            setFormData({
                minLength:"",
        maxLength:"",
        rangeLength:"",
        minValue:"",
        maxValue:"",
        rangeValue:""
             
              
      
      
      
            })
          }
        









    }


    return(
        <form className="w-1/4 ml-2" >
            <legend className="text-3xl font-bold text-red-800 border-b-[3.5px]">
            Form Validation
        </legend>

        {/* MINLENGTH */}
        <section className="form-group p-[1.5px] my-3">
          <label>Minlength</label>
          <div className="inp mt-2">
            <input
              type="text"
              placeholder="Min 7 characters"
              className="border bg-slate-50 p-2 w-full"
              name="minLength" value={minLength}
              onChange={handleChange}/>
              <div className="form-error text-red-600 text-sm">
              {errors.minLength && <span>{errors.minLength}</span>}
            </div>
          </div>
        </section>

        {/* MAXLENGTH */}
        <section className="form-group p-[1.5px] my-3">
          <label>Maxlength</label>
          <div className="inp mt-2">
            <input
              type="text"
              placeholder="Max 7 characters"
              className="border bg-slate-50 p-2 w-full"
              name="maxLength" value={maxLength}
              onChange={handleChange}
              />
              <div className="form-error text-red-600 text-sm">
              {errors.maxLength && <span>{errors.maxLength}</span>}
            </div>
          </div>
        </section>

        {/* RangeLENGTH */}
        <section className="form-group p-[1.5px] my-3">
          <label>Rangelength</label>
          <div className="inp mt-2">
            <input
              type="number"
              placeholder="7-45 character"
              className="border bg-slate-50 p-2 w-full"
              name="rangeLength" value={rangeLength}
              onChange={handleChange} />
              <div className="form-error text-red-600 text-sm">
              {errors.rangeLength&& <span>{errors.rangeLength}</span>}
            </div>
          </div>

        </section>

        {/* MINValue */}
        <section className="form-group p-[1.5px] my-3">
          <label>Minvalue</label>
          <div className="inp mt-2">
            <input
              type="number"
              placeholder="Minvalue 18"
              className="border bg-slate-50 p-2 w-full"
              name="minValue" value={minValue}
              onChange={handleChange}/>
              <div className="form-error text-red-600 text-sm">
              {errors.minValue&& <span>{errors.minValue}</span>}
            </div>
          </div>
        </section>

        {/* MaxLENGTH */}
        <section className="form-group p-[1.5px] my-3">
          <label>Maxvalue</label>
          <div className="inp mt-2">
            <input
              type="number"
              placeholder="Maxvalue 18"
              className="border bg-slate-50 p-2 w-full"
              name="maxValue" value={maxValue}
              onChange={handleChange}/>
              <div className="form-error text-red-600 text-sm">
              {errors.maxValue&& <span>{errors.maxValue}</span>}
            </div>
          </div>
        </section>


        {/* RangeValue */}
        <section className="form-group p-[1.5px] my-3">
          <label>RangeValue</label>
          <div className="inp mt-2">
            <input
              type="number"
              placeholder="Range 18-45 character"
              className="border bg-slate-50 p-2 w-full"
              name="rangeValue" value={rangeValue}
              onChange={handleChange}/>
              <div className="form-error text-red-600 text-sm">
              {errors.rangeValue&& <span>{errors.rangeValue}</span>}
            </div>
              
          </div>
        </section>

        <section className="form-group p-[1.5px] my-3">
          <button className="rounded-sm bg-red-800 text-white px-4 py-1" onClick={handleSubmit} >
            Submit
          </button>
          <button className="rounded-sm bg-green-600 text-white px-4 py-1 ms-1" > Reset
          </button>
        </section>




        </form>
    )
}
export default Form2;