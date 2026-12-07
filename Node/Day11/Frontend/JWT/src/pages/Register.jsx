import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router-dom"


const Register = () => {
    const navigate=useNavigate()
    const[datas,setDatas]=useState({name:"",email:"",password:""})

    const handleData=(e)=>{
        setDatas({...datas,[e.target.name]:e.target.value})
    }
    const handleSubmit=async(e)=>{
        e.preventDefault()

        const inputDatas=await axios.post("http://localhost:5000/api/auth/insert",datas)
        setDatas({name:"",email:"",password:""})
        navigate("/Login")
    }
  return (
    <>
    <h1>Register Form...</h1>
    <form onSubmit={handleSubmit}>
        <input type="text" placeholder='Enter a Name' onChange={handleData} value={datas.name} name='name' /><br/><br/>
         <input type="email" placeholder='Enter a Email' onChange={handleData} value={datas.email} name='email' /><br/><br/>
          <input type="password" placeholder='Enter a Password' onChange={handleData} value={datas.password} name='password' /><br/><br/>
         <input type="submit" value={"Submit"} />
    </form>
    </>
  )
}

export default Register