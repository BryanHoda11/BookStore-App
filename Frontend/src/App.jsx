import React from 'react'
import Navbar from './components/Navbar';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Publish from './components/Publish';
import Home from './components/Home';
import Footer from './components/Footer';
import Books from './components/Books';
import { Toaster } from "react-hot-toast";

function App() {

  return (
    <>
      <Toaster position="bottom-right" />
      <div className="min-h-screen flex flex-col">
        <Router>
          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Publish" element={<Publish />} />
            <Route path="/Books" element={<Books />} />
          </Routes>

          <Footer />
        </Router>
      </div>
    </>
  )
}

export default App
