import { useState } from 'react'

import './App.css'
import Navbar from './navbar/nav'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/home/home"
import About from "./pages/about/about"
import Contact from "./pages/contact/contact"
import Footer from './footer/footer'

function App() {
  

  return (
    <>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        <Footer />
     </BrowserRouter>
    </>
  )
}

export default App
