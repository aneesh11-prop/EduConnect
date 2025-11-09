import React from 'react'
import { Link } from 'react-router-dom'
// Assuming you might use lucide-react or similar for icons
const ArrowRight = ({ size }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>;
const BookOpen = ({ size }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 17a5 5 0 0 1 10 0V2h-10z"/><path d="M12 17a5 5 0 0 0 10 0V2h-10z"/></svg>;
const Scroll = ({ size }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 18v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2"/><path d="M4 18V4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14"/><path d="M4 8h16"/><path d="M4 14h16"/></svg>;

// Note: Tailwind classes updated for better visual appeal.

export default function Home(){
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="bg-blue-50 p-10 rounded-xl shadow-lg text-center">
        <h2 className="text-4xl font-extrabold text-blue-800">
          Empowering Education, Connecting Communities
        </h2>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          EduConnect links students, families, and volunteers to essential resources, including financial aid and learning materials.
        </p>
        <div className="mt-8 flex justify-center space-x-4">
          <Link 
            to="/aid" 
            className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition duration-300 transform hover:scale-105"
          >
            <span>Find Scholarships & Aid</span>
            <ArrowRight size={20} />
          </Link>
          <Link 
            to="/learning" 
            className="flex items-center space-x-2 px-6 py-3 border border-blue-600 text-blue-600 font-semibold rounded-lg shadow-md hover:bg-blue-50 transition duration-300"
          >
            <span>Access Learning Hub</span>
            <BookOpen size={20} />
          </Link>
        </div>
      </section>

      {/* Quick Links / Features */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/aid" className="p-6 border rounded-lg shadow-sm hover:shadow-md transition duration-300 text-center bg-white">
            <h3 className="text-xl font-semibold text-blue-700">Scholarship Schemes</h3>
            <p className="text-gray-500 mt-1">Discover government and private funding opportunities.</p>
        </Link>
        <Link to="/learning" className="p-6 border rounded-lg shadow-sm hover:shadow-md transition duration-300 text-center bg-white">
            <h3 className="text-xl font-semibold text-blue-700">Video & PDF Resources</h3>
            <p className="text-gray-500 mt-1">Free, offline-friendly study materials for all subjects.</p>
        </Link>
        <Link to="/volunteer" className="p-6 border rounded-lg shadow-sm hover:shadow-md transition duration-300 text-center bg-white">
            <h3 className="text-xl font-semibold text-blue-700">Become a Volunteer</h3>
            <p className="text-gray-500 mt-1">Help tutor, mentor, or organize community events.</p>
        </Link>
      </section>

      {/* Latest Notices - Hardcoded Mockup */}
      <section>
        <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
            <Scroll className="mr-2 text-red-500" size={24} /> Latest Notices
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="border border-red-200 bg-red-50 p-4 rounded-lg shadow-sm hover:shadow-md transition duration-300">
            <p className="font-medium text-red-700">📢 New! Government Scholarship Application Deadline: Oct 30.</p>
            <Link to="/notice" className="text-sm text-blue-600 hover:underline mt-1 block">View Details</Link>
          </div>
          <div className="border p-4 rounded-lg shadow-sm hover:shadow-md transition duration-300 bg-white">
            <p className="font-medium">Free evening tuition starts Monday at community hall.</p>
            <Link to="/notice" className="text-sm text-blue-600 hover:underline mt-1 block">View Details</Link>
          </div>
        </div>
        <div className="text-center mt-6">
            <Link to="/notice" className="text-blue-600 font-semibold hover:text-blue-800">View All Notices →</Link>
        </div>
      </section>
    </div>
  )
}