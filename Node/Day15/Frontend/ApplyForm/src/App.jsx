import axios from "axios"
import { useState } from "react"




const App = () => {
  const skillOption=[ "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "MySQL",
    "Java",
    "Spring Boot",
    "Python",
    "C",
    "C++",
    "Tailwind CSS",
    "Bootstrap",
    "Git",
    "GitHub"]
   
  const[datas,setDatas]=useState({name:"",email:"",phone:"",age:"",address:"",collegeName:"",degree:"",
    specification:"",skills:[],certi_name:"",certi_role:"",certi_start:"",certi_end:""})
  const [resume,setResume]=useState(null)
  const [skillInput,setSkillInput]=useState("")
  const [canDetails,setCanDetails]=useState(null)
  const[isedit,setIsEdit]=useState(false)




const handleChange=(e)=>{
  setDatas({...datas,[e.target.name]:e.target.value})
}
const handleProfile=(e)=>{
setResume(e.target.files[0])
}
const handleSubmit=async (e) => {
  e.preventDefault()
  try {
    const use=new FormData()
    use.append("name",datas.name)
    use.append("email",datas.email)
    use.append("phone",datas.phone)
    use.append("age",datas.age)
    use.append("address",datas.address)
    use.append("collegeName",datas.collegeName)
    use.append("degree",datas.degree)
    use.append("specification",datas.specification)
    use.append("skills",JSON.stringify(datas.skills))
    use.append("certi_name",datas.certi_name)
    use.append("certi_role",datas.certi_role)
    use.append("certi_start",datas.certi_start)
    use.append("certi_end",datas.certi_end)
    if (resume) {
  use.append("resume", resume);
}
    const details=isedit?await axios.put(`http://localhost:5000/api/auth/update/${canDetails._id}`,use):await axios.post("http://localhost:5000/api/auth/add",use)
    setCanDetails(details.data.data)
   
     setIsEdit(false)
    alert(isedit?"Updated Successfully...":"Application submitted..")
    setDatas({name:"",email:"",phone:"",age:"",address:"",collegeName:"",degree:"",specification:"",skills:[],certi_name:"",certi_role:"",certi_start:"",certi_end:""})
    setResume(null)
    
  } catch (error) {
    console.log(error);
    alert("error...",error)
    
  }
  
}
 const filterSkills=skillOption.filter((e)=>e.toLowerCase().includes(skillInput.toLowerCase()))
const addSkills = (skill) => {
  if (!datas.skills.includes(skill)) {
    setDatas({ ...datas, skills: [...datas.skills, skill] }) 
  }
  setSkillInput("")
}
 
const removeSkill=(skill)=>(
  setDatas({...datas,skills:datas.skills.filter((e)=>e!==skill)})
)
const handleEdit=()=>{
setDatas({
  name:canDetails.name,
   email:canDetails.email,
    phone:canDetails.phone,
     address:canDetails.address,
      age:canDetails.age,
       collegeName:canDetails.collegeName,
        degree:canDetails.degree,
         specification:canDetails.specification,
          skills:canDetails.skills,
           certi_name:canDetails.certi_name,
            certi_role:canDetails.certi_role,
             certi_start:canDetails.certi_start,
              certi_end:canDetails.certi_end
})
setIsEdit(true)
}


const handleDelete=async()=>{
  try {
    const confirm=window.confirm("Are you sure want to Delete...")
    if(!confirm){
      return
    }
    await axios.delete(`http://localhost:5000/api/auth/delete/${canDetails._id}`)
    setCanDetails(null)
    setIsEdit(false)
  } catch (error) {
    console.log(error);
    alert("Delete Failed...")
    
  }
}


 
  return (
    <>
    <form onSubmit={handleSubmit}>
      <label >Enter a Name:</label>
      <br/>
      <input type="text" placeholder='Enter a Name' onChange={handleChange} value={datas.name} name='name'/><br/>
      <label >Enter a Email:</label>
      <br/>
      <input type="email" placeholder='Enter a Email' onChange={handleChange} value={datas.email} name='email'/><br/>
      <label >Enter a Phone Number:</label>
      
      <br/><input type="number" placeholder='Enter a Phone Number' onChange={handleChange} value={datas.phone} name='phone'/><br/>
      <label >Enter a Age:</label>
     <br/> <input type="number" placeholder='Enter a Age' onChange={handleChange} value={datas.age} name='age'/><br/>
       <label >Enter a Adress:</label>
      <br/><input type="text" placeholder='Enter a Adress' onChange={handleChange} value={datas.address} name='address'/><br/>
      <label >Enter a College Name:</label>
      <br/><input type="text" placeholder='Enter a College Name' onChange={handleChange} value={datas.collegeName} name='collegeName'/><br/>
      <label >Enter a Degree:</label>
     <br/> <input type="text" placeholder='Enter a Degree' onChange={handleChange} value={datas.degree} name='degree'/><br/>
      <label >Enter a specification:</label>
      <br/><input type="text" placeholder='Enter a Specification' onChange={handleChange} value={datas.specification} name='specification'/><br/>
      <label >Enter a skills:</label>
      <br/><input type="text" placeholder='Enter a skill...' onChange={(e)=>setSkillInput(e.target.value)} value={skillInput} /><br/>
      <div>
        {filterSkills.length&&skillInput.length > 0 &&(<div>
          {filterSkills.map((skill,i)=>(
   <div key={i+1} onClick={()=>addSkills(skill)}  style={{ cursor: "pointer" }}>
<h1>{skill}</h1>
   </div>
          ))}
        </div>)}
        {datas.skills.map((skill,i)=>(
          <div key={i} >
            {skill}
            <button type="button" onClick={()=>removeSkill(skill)}>X</button>
          </div>
        ))}
      </div>
      <label >Enter a Certificate Name:</label>
      <br/><input type="text" placeholder='Enter a certificate Name' onChange={handleChange} value={datas.certi_name} name='certi_name'/><br/>
      <label >Enter a Role:</label>
      <br/><input type="text" placeholder='Enter a Role' onChange={handleChange} value={datas.certi_role} name='certi_role'/><br/>
      <label >Enter a certification Start:</label>
     <br/> <input type="date" placeholder='Enter a start Date' onChange={handleChange} value={datas.certi_start} name='certi_start'/><br/>
      <label >Enter a certification End:</label>
      <br/><input type="Date" placeholder='Enter a End Date' onChange={handleChange} value={datas.certi_end} name='certi_end'/><br/>
      
     
      <label >Resume</label>
      <br/><input type="file"  name="resume" accept=".pdf,.jpeg,.png" onChange={handleProfile}/>
      <br/>
      <br/>
      <button type="submit">{isedit ? "Update Candidate" : "Submit"}</button>

    </form>
    {canDetails&&(
      <div>
    <h1>Candiate Details...</h1>
          <h1>Name: {canDetails.name}</h1>
          <h1>Email: {canDetails.email}</h1>
          <h1>Phone Number: {canDetails.phone}</h1>
          <h1>Address: {canDetails.address}</h1>
          <h1>Age: {canDetails.age}</h1>
          <h1>College Name: {canDetails.collegeName}</h1>
          <h1>Degree: {canDetails.degree}</h1>
          <h1>Specification: {canDetails.specification}</h1>
          <h1>Skills: {canDetails.skills.join(",")}</h1>
          <h1>Certification Name: {canDetails.certi_name}</h1>
          <h1>Certification Role: {canDetails.certi_role}</h1>
          <h1>Certification StartDate: {canDetails.certi_start}</h1>
          <h1>Certification EndDate: {canDetails.certi_end}</h1>
           <button onClick={handleEdit}>Edit</button>
           <button onClick={handleDelete}>Delete</button>
        
  </div>)}
    
    
    </>
  )
}

export default App