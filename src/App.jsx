import React from 'react'
import { BrowserRouter,Routes, Route } from 'react-router-dom'
import Hero from './component/Hero'
import Nav from './component/Nav'
import Offers from './component/Offers'
import Home from './pages/Home'
import Service from './pages/Service'
import Contact from './pages/Contact'
import Footer from './component/Footer'

const App = () => {
  return (
    <BrowserRouter>
    
   <div className='relative'>
    <Nav/>
   </div>
    <Routes>
      <Route path='/'element={<Home/>}/>
      <Route path='/Service'element={<Service/>}/>
      <Route path='/Contact'element={<Contact/>}/>
    </Routes>
    <Footer/>
   </BrowserRouter>


   
  )
}

export default App