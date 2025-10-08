import React from 'react'
import { Link } from 'react-router-dom'
export default function Header(){
  return (
    <header className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">EduConnect</h1>
        <nav className="space-x-4">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/aid" className="hover:underline">Aid Finder</Link>
          <Link to="/learning" className="hover:underline">Learning Hub</Link>
          <Link to="/notice" className="hover:underline">Noticeboard</Link>
          <Link to="/volunteer" className="hover:underline">Volunteer</Link>
        </nav>
      </div>
    </header>
  )
}