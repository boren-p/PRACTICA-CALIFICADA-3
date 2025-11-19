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
        <nav className=''>
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/details">Details</Link>
          <Link to="/features">Features</Link>
          <Link to="/proyects">Proyects</Link>
          <Link to="/team">Team</Link>
          <Link to="/contact">Contact</Link>
        </nav>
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
