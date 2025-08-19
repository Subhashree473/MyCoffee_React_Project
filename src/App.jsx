import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'

import './App.css'
import NavBar from './Components/CommenPages/NavBar'
import Home from './Components/Pages/Home'
import Contact from './Components/Pages/Contact'
import Footer from './Components/CommenPages/Footer'
import Menu from './Components/Pages/Menu'
import About from './Components/Pages/About'
import Gallary from './Components/Pages/Gallary'

function App() {

  return (
    <>
     <NavBar/>
     
     <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/menu' element={<Menu/>} />
      <Route path='/contact' element={<Contact/>} />
      <Route path='/about' element={<About/>} />
      <Route path='/gallery' element={<Gallary/>} />

     </Routes>

     <Footer/>
    </>
  )
}

export default App
