import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';          // Navbar component
import Home from './Pages/Home';                    // Home page component (fix path if needed)
import Movies from './components/Movies';           // Movie component
import Moviesss from './Pages/Moviesss';           // Moviesss page
import About from './Pages/About';                  // About page
import Blog from './Pages/Blog';                    // Blog page
import Contact from './Pages/Contact';              // Contact page, fix path


function App() {
  return (
    <div>
      {/* <Form /> */}
      
      <BrowserRouter>
      <Navbar />
           <Routes>
            < Route path="/" element={<Home/>} />
            <Route path="/About" element={<About/>} />
            <Route path="/Contact" element={<Contact />} />
            <Route path="/moviesss" element={<Moviesss />} />
            <Route path="/Blog" element={<Blog />} />
           </Routes>
      </BrowserRouter>

    </div>
  );
}

export default App;


