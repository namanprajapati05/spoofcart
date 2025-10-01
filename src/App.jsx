import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Nav from './component/Nav'
import Features from './component/Features'
import  Pricing  from './component/Pricing'
import  Get_our_price  from './component/Get_our_price'
import Support from './component/Support'
import Blog from './component/Blog'
import Login from './component/Login'
import Started from './component/Started'
import Home from './component/Home'

const App = () => {
  return (
    <div>

      <BrowserRouter>

       <Nav/>
       
  
       <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/Features' element={<Features/>} />
        <Route path='/pricing' element={<Pricing/>} />
        <Route path='/get_our_price' element={<Get_our_price/>} />
        <Route path='/support' element={<Support/>} />
        <Route path='/blog' element={<Blog/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/started' element={<Started/>}/>

       </Routes>


      </BrowserRouter>
      
    </div>
  )
}

export default App
