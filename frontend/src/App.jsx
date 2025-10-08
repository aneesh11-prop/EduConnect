import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/home'
import AidFinder from './pages/AidFinder'
import LearningHub from './pages/LearningHub'
import Noticeboard from './pages/Noticeboard'
import Volunteer from './pages/Volunteer'
import Header from './components/Header'
import Footer from './components/Footer'

export default function App(){
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto p-4">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/aid" element={<AidFinder/>} />
          <Route path="/learning" element={<LearningHub/>} />
          <Route path="/notice" element={<Noticeboard/>} />
          <Route path="/volunteer" element={<Volunteer/>} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
