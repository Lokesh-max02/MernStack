import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
  const navigate=useNavigate()
  const[user,setUser]=useState(null)


  const getProfile=async()=>{
  const Token=localStorage.getItem("token")
  if(!Token){
    navigate("/Login")
    return
  }
  try {
    const res=await axios.get("http://localhost:5000/api/auth/profile",{headers:{Authorization:`Bearer ${Token}`}})
   setUser(res.data.user)
  } catch (error) {
    localStorage.removeItem("token")
    navigate("/Login")
  }
  }
  useEffect(()=>{
    getProfile()
  },[navigate])
  console.log(user);
  
  return (
   <>
   <h1>DashBoard..</h1>
   

   
   </>
  )
}

export default Dashboard