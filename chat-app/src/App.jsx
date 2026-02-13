import { useState } from 'react'
import {Route, Routes} from 'react-router-dom'
import Login from './pages/Login/Login1/Login'
import Chat from './pages/Login/Chat/Chat'
import Profile from './pages/ProfileUpdate/Profile'

import './App.css'

const App=()=> {
  
  return (
    <>
     <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/chat' element={<Chat/>}/>
      <Route path='/profile' element={<Profile/>}/>
  
     </Routes>
 
    </>
  )
}

export default App
