import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from "./pages/Home"
import Services from "./pages/Services"
import Details from "./pages/Details"
import Features from "./pages/Features"
import Proyects from "./pages/Proyects"
import Team from "./pages/Team"
import Contact from "./pages/Contact"

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <header className='fixed border-b border-white  py-4 px-40 w-full flex justify-between backdrop-blur-md'>
        <nav className='flex items-center gap-10'>
          <div style={{backgroundImage:"url('/logo.png')"}} className='w-30 h-10 bg-no-repeat bg-center'></div>
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/details">Details</Link>
          <Link to="/features">Features</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <div className='flex gap-2'>
          <button className='rounded-[7px] px-5 py-2'>Sign In</button>
          <button className='rounded-[7px] px-5 py-2 bg-white opacity-75 shadow-2xl active:shadow-none'>
            <h3>Sign Up</h3>
          </button>
        </div>
        </header>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/services" element={<Services/>}/>
          <Route path="/details" element={<Details/>}/>
          <Route path="/features" element={<Features/>}/>
          <Route path="/proyects" element={<Proyects/>}/>
          <Route path="/team" element={<Team/>}/>
          <Route path="/contact" element={<Contact/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
