import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Home from './components/Home';
import Blogs from './components/Blogs';
import Recpies from './components/Recpies';
import Writes from './components/Writes';


const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <Home />
          </>
        } />
       
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/recpies" element={<Recpies />} />
        <Route path="/writes" element={<Writes />} />
        </Routes>
</BrowserRouter>
  );
}

export default App;
