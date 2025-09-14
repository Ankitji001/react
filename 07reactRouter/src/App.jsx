import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes, Route } from "react-router";
import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'
import Home from './components/Home/Home'
import About from './components/About/About'
import Contact from './components/Contact/Contact';
import User from './components/user/User';
import Github from './components/Github/Github';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Header/>
     <Routes> 
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path='/contact' element={<Contact/>}></Route>
        <Route path='/user/:userid' element={<User/>}></Route>
        <Route path='/github' element={<Github/>}></Route>
      </Routes>
     <Footer/>
    </>
  )
}

export default App
