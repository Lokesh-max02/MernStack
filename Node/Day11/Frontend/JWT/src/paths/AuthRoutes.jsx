import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Register from '../pages/Register'
import Login from '../pages/Login'
import Dashboard from '../pages/Dashboard'

const AuthRoutes = () => {
  return (
    <>
    <Routes>
     <Route  path='/' element={<Register/>}/>
      <Route  path='/Login' element={<Login/>}/>
       <Route  path='/Dashboard' element={<Dashboard/>}/>

    </Routes>
    </>
  )
}

export default AuthRoutes