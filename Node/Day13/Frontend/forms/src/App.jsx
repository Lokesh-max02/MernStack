import axios from "axios"
import { useState } from "react"


const App = () => {
  const[datas,setDatas]=useState({name:"",email:"",address:"",phone:"",college:"",degree:"",stream:"",skill:"",certi_company:"",certi_name:"",certi_startDate:"",certi_endDate:""})


  const handleChange=(e)=>{
    setDatas({...datas,[e.target.name]:e.target.value})
  }
  const handleSubmit=async(e)=>{
    e.preventDefault()
    try {
      const details=await axios.post("http://localhost:5000/api/auth/add",datas)
      alert("Data Stored Successfully...")
      setDatas({name:"",email:"",address:"",phone:"",college:"",degree:"",stream:"",skill:"",certi_company:"",certi_name:"",certi_startDate:"",certi_endDate:""})
    } catch (error) {
      console.log(error);
      
    }
  }
  return (
    <>
    <input type="text" placeholder='Enter a Name' onChange={handleChange} value={datas.name} name='name' /><br/><br/>
     <input type="email" placeholder='Enter a Email' onChange={handleChange} value={datas.email} name='email' /><br/><br/>
      <input type='text' placeholder='Enter a Address' onChange={handleChange} value={datas.address} name='address' /><br/><br/>
       <input type="number" placeholder='Enter a Phone Number' onChange={handleChange} value={datas.phone} name='phone' /><br/><br/>
        <input type="text" placeholder='Enter a College Name' onChange={handleChange} value={datas.college} name='college' /><br/><br/>
         <input type="text" placeholder='Enter a Degree' onChange={handleChange} value={datas.degree} name='degree' /><br/><br/>
          <input type="text" placeholder='Enter a Stream' onChange={handleChange} value={datas.stream} name='stream' /><br/><br/>
           <input type="text" placeholder='Enter a Skill' onChange={handleChange} value={datas.skill} name='skill' /><br/><br/>
            <input type="text" placeholder='Enter a Company Name' onChange={handleChange} value={datas.certi_company} name='certi_company' /><br/><br/>
             <input type="text" placeholder='Enter a Domain' onChange={handleChange} value={datas.certi_name} name='certi_name' /><br/><br/>
              <input type="date" placeholder='Enter a StartDate' onChange={handleChange} value={datas.certi_startDate} name='certi_startDate' /><br/><br/>
              <input type="date" placeholder='Enter a EndDate' onChange={handleChange} value={datas.certi_endDate} name='certi_endDate' /><br/><br/>
              <button onClick={handleSubmit}>Submit</button>
    </>
  )
}

export default App