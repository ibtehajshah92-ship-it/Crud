import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

function Edit() {
    const location = useLocation()
    const navigate = useNavigate()
    const [data,setdata] = useState({
    name:String,
    email:String,
    address:String,
    age:String,
    phone:String
    })

    useEffect(()=>{
        if (location.state) {
            setdata(location.state)
        }
    },[location.state])

    const input =(e)=>{
        setdata({...data,[e.target.name]:e.target.value})
    }

    const submit=()=>{
        axios.put(`http://localhost:4000/register/ ${data._id}`,data).then(()=>{
            alert("Updated")
            navigate('/fetch')
        })
    }
  return (
    <>
    
    <form action="">
        <div className="form-group mt-2">
            <input type="text" value={data.name} placeholder='Enter Your Name' className='form-control' name='name' onChange={input}/>
        </div>
        <div className="form-group mt-2">
            <input type="text" value={data.email} placeholder='Enter Your Email' className='form-control' name='email' onChange={input}/>
        </div>
        <div className="form-group mt-2">
            <input type="text" value={data.address} placeholder='Enter Your Address' className='form-control' name='address' onChange={input}/>
        </div>
        <div className="form-group mt-2">
            <input type="text" value={data.age} placeholder='Enter Your Age' className='form-control' name='age' onChange={input}/>
        </div>
        <div className="form-group mt-2">
            <input type="text" value={data.phone} placeholder='Enter Your Phone' className='form-control' name='phone' onChange={input}/>
        </div>
        <div className="form-group mt-2">
            <input type="button" value="UPDATE" className='btn btn-primary' onClick={submit}/>
        </div>
    </form>
    </>
  )
}

export default Edit