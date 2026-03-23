import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Add() {
    const navigate = useNavigate()
    const [data,setdata] = useState({
    name:String,
    email:String,
    address:String,
    age:String,
    phone:String
    })

    const input =(e)=>{
        setdata({...data,[e.target.name]:e.target.value})
    }

    const submit=()=>{
        axios.post("http://localhost:4000/register",data).then(()=>{
            alert("Inserted")
            navigate('/fetch')
        })
    }
  return (
    <>
    
    <form action="">
        <div className="form-group mt-2">
            <input type="text" placeholder='Enter Your Name' className='form-control' name='name' onChange={input}/>
        </div>
        <div className="form-group mt-2">
            <input type="text" placeholder='Enter Your Email' className='form-control' name='email' onChange={input}/>
        </div>
        <div className="form-group mt-2">
            <input type="text" placeholder='Enter Your Address' className='form-control' name='address' onChange={input}/>
        </div>
        <div className="form-group mt-2">
            <input type="text" placeholder='Enter Your Age' className='form-control' name='age' onChange={input}/>
        </div>
        <div className="form-group mt-2">
            <input type="text" placeholder='Enter Your Phone' className='form-control' name='phone' onChange={input}
            
            
            />
        </div>
        <div className="form-group mt-2">
            <input type="button" value="ADD DATA" className='btn btn-primary' onClick={submit}/>
        </div>
    </form>
    </>
  )
}

export default Add