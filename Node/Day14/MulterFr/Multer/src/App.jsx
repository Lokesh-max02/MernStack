import axios from "axios"
import { useState } from "react"

const App = () => {
const[datas,setDatas]=useState({name:"",email:"",phone:""})
const[image,setImage]=useState(null)

const handleChange=(e)=>{
  setDatas({...datas,[e.target.name]:e.target.value})
}
const handleImage=(e)=>{
  setImage(e.target.files[0])
}

const handleSubmit=async(e)=>{
e.preventDefault()
try {
  const formData=new FormData()
  formData.append("name",datas.name)
   formData.append("email",datas.email)
    formData.append("phone",datas.phone)
     formData.append("image",image)
     const response=await axios.post("http://localhost:5000/api/auth/addProfile", formData)
     alert("form Successfully submited...")
      console.log(response.data);

     setDatas({name:"",email:"",phone:""})
     setImage(null)
} catch (error) {
   console.log(error);
            alert(error.response?.data?.msg || "Upload failed");
}
}
  return (
    <>
    <form onSubmit={handleSubmit}>
      <label >Enter a Name: </label>
      <input type="text" placeholder='Enter a Name' onChange={handleChange} value={datas.name} name='name' />
      <br/>
        <label >Enter a Email: </label>
        <input type="email" placeholder='Enter a Email' onChange={handleChange} value={datas.email} name='email' />
          <br/>
          <label >Enter a Phone Number: </label>
          <input type="number" placeholder='Enter a Phone Number' onChange={handleChange} value={datas.phone} name='phone' />
         <br/>
         
          <label >Profile Image</label>
          <br/>
          
          <input type="file" accept='image/*' onChange={handleImage} />
          <br/>
          <button type='submit'>Submit</button>
    </form>
    
    </>
  )
}

export default App