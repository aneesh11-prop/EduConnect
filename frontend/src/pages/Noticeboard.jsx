import React, {useEffect,useState} from 'react'
export default function Noticeboard(){
  const [notices,setNotices]=useState([])
  
  // Updated mock data with 6 notices
  useEffect(()=>{
    const mockNotices = [
        { 
            _id: 'n1', 
            title: 'New PM-YASASVI Scholarship Application Open', 
            body: 'Applications for the PM-YASASVI scheme are now open. Check eligibility and guidelines immediately.', 
            date: new Date('2025-10-25'), 
            type: 'scholarship',
            link: 'https://yet.nta.ac.in' // Link to PM-YASASVI/NSP portal
        },
        { 
            _id: 'n2', 
            title: 'Upcoming Free Math Workshop', 
            body: 'Learn advanced trigonometry. Oct 28, 5PM at Community Hall. Registration is not required.', 
            date: new Date('2025-10-20'), 
            type: 'general',
            link: '' 
        },
        { 
            _id: 'n3', 
            title: 'Monthly GK Quiz Challenge is Live!', 
            body: 'Take the assessment on the MyGov platform for a chance to win a prize. Deadline: Nov 30.', 
            date: new Date('2025-10-27'), 
            type: 'quiz',
            link: 'https://quiz.mygov.in/' // Link to MyGov Quiz portal
        },
        {
            _id: 'n4',
            title: 'Important: NSP Application Verification Deadline',
            body: 'Institutes must verify all pending National Scholarship Portal applications by November 15th.',
            date: new Date('2025-10-28'),
            type: 'scholarship',
            link: 'https://scholarships.gov.in'
        },
        {
            _id: 'n5',
            title: 'Volunteer Meeting Scheduled for Saturday',
            body: 'All active volunteers please attend the planning meeting this Saturday at 10 AM in the library.',
            date: new Date('2025-10-26'),
            type: 'general',
            link: ''
        },
        {
            _id: 'n6',
            title: 'New Video Lessons Uploaded: Class 10 Science',
            body: 'Fresh video resources covering Human Anatomy and Chemical Reactions are now available in the Learning Hub.',
            date: new Date('2025-10-24'),
            type: 'general',
            link: '/learning' // Link to internal page
        },
    ];
    
    fetch('/api/notices')
      .then(r=>r.json())
      .then(data=>{
        // Combine fetched data with mock data and sort by date descending
        const finalData = [...data, ...mockNotices.filter(m => !data.some(d => d.title === m.title))].sort((a, b) => new Date(b.date) - new Date(a.date));
        setNotices(finalData)
      })
      .catch(()=>{
        setNotices(mockNotices.sort((a, b) => new Date(b.date) - new Date(a.date)))
      })
  },[])

  const getTagColor = (type) => {
    switch ((type || '').toLowerCase()) {
      case 'scholarship':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'quiz':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-red-700">Community Notices (6 Items)</h2>
      <p className="text-lg text-gray-600">Important announcements regarding events, aid, and learning opportunities.</p>
      <ul className="space-y-4">
        {notices.map(n=> (
          <li key={n._id} className="border border-gray-200 p-4 rounded-lg shadow-md transition duration-300 bg-white">
            <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-xl text-gray-800">{n.title}</h3>
                <span className={`text-xs font-medium px-3 py-1 rounded-full border ${getTagColor(n.type)}`}>
                    {(n.type || 'General').toUpperCase()}
                </span>
            </div>
            <p className="text-gray-600 mb-3">{n.body}</p>
            <div className="flex justify-between items-center text-sm">
                <p className="text-gray-400">Date: {new Date(n.date).toLocaleDateString()}</p>
                {/* Conditional rendering of the link button */}
                {n.link && (
                    <a 
                        href={n.link} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition duration-200 font-semibold"
                    >
                        View Details →
                    </a>
                )}
            </div>
          </li>
        ))}
      </ul>
      {notices.length === 0 && <div className="text-center text-gray-500 py-6">No active notices found.</div>}
    </div>
  )
}