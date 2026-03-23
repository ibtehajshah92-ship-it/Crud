import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Fetch() {
  const navigate = useNavigate()
  const [data ,setdata] = useState([])

  useEffect(()=>{
    const apiurl = "http://localhost:4000/register"
    axios.get(apiurl).then((res)=>{
      setdata(res.data)
    })
  },[])

  const dltbtn =(id)=>{
    axios.delete(`http://localhost:4000/register/${id}`).then(()=>{
      alert("Delete")
      const apiurl = "http://localhost:4000/register"
    axios.get(apiurl).then((res)=>{
      setdata(res.data)
    })
    })
  }

  const upbtn = (data)=>{
    navigate('/edit', {state : data})
  }
  
  return (
    <>

    <table className='table'>
      <thead>
        <tr>
          <th>ID</th>
          <th>NAME</th>
          <th>EMAIL</th>
          <th>ADDRESS</th>
          <th>AGE</th>
          <th>PHONE</th>
          <th>OPTION</th>
        </tr>
      </thead>
      <tbody>
          {
            data.map((req)=>(
              <tr key={req._id}>
                <td>{req._id}</td>
                <td>{req.name}</td>
                <td>{req.email}</td>
                <td>{req.address}</td>
                <td>{req.age}</td>
                <td>{req.phone}</td>
                <td>
                  <button className='btn btn-danger' onClick={()=>dltbtn(req._id)}>DELETE</button>
                  <button className='btn btn-warning' onClick={()=>upbtn(req)}>EDIT</button>
                </td>
              </tr>
            ))
          }
      </tbody>
    </table>
    </>
  )
}

export default Fetch