import React from 'react'
import { Link } from 'react-router-dom'
export default function Home(){
  return (
    <div>
      <section className="mb-6">
        <h2 className="text-2xl font-bold">EduConnect — Community Education Support</h2>
        <p className="mt-2">Connects families, volunteers and resources to improve literacy and school retention.</p>
        <div className="mt-4 space-x-2">
          <Link to="/aid" className="px-4 py-2 bg-blue-600 text-white rounded">Find Aid</Link>
          <Link to="/learning" className="px-4 py-2 border rounded">Learning Hub</Link>
        </div>
      </section>

      <section>
        <h3 className="text-xl font-semibold mb-2">Latest Notices</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border p-3">Free evening tuition starts Monday at community hall.</div>
          <div className="border p-3">Book donation camp — donate textbooks.</div>
        </div>
      </section>
    </div>
  )
}
