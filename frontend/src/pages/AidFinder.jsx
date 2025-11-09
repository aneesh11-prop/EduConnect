import React, {useEffect, useState} from 'react'
import ResourceCard from '../components/ResourceCard'

// Helper function to format the date (kept from last update)
const formatDate = (dateString) => {
    if (!dateString) return null;
    return new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

export default function AidFinder(){
  
  // Mock data for Quiz/Assessment section (Increased to 4)
  const quizResources = [
    { 
      title: "MyGov Quiz Portal (Govt. of India)", 
      desc: "Official platform by the Government of India for various topical and knowledge-based quizzes with prizes.", 
      link: "https://quiz.mygov.in/",
      type: 'quiz'
    },
    { 
      title: "General Knowledge Quizzes (External)", 
      desc: "Test your General Knowledge, History, and Science with external educational quizzes.", 
      link: "https://studentsgkquiz.blogspot.com/p/india-quiz.html",
      type: 'quiz'
    },
    {
      title: "Cyber Security Awareness Quiz",
      desc: "An important quiz on internet safety and cyber hygiene practices.",
      link: "https://quiz.mygov.in/quiz/hashtag-suraksha-cyber-security-awareness-quiz-senior-category-18-19-years/",
      type: 'quiz'
    },
    {
      title: "Basic Mathematics Assessment",
      desc: "Practice test for foundational mathematics concepts (Algebra and Geometry).",
      link: "https://www.testbook.com/maths-quiz", // Example external link
      type: 'quiz'
    },
  ];

  const [list,setList]=useState([])
  
  useEffect(()=>{
    // Mock data updated with deadlines (Increased to 6)
    const mockDataWithDeadlines = [
        {
            _id: 'govt1',
            title: 'National Scholarship Portal (NSP) - New Cycle',
            description: 'The single-window system for applying to various Central Sector and UGC Schemes.',
            link: 'https://scholarships.gov.in',
            type: 'government',
            deadline: new Date(new Date().setMonth(new Date().getMonth() + 2)) // Future date
        },
        {
            _id: 'govt2',
            title: 'PM-YASASVI Scholarship Scheme (OBC/EBC)',
            description: 'Scholarship for young achievers for OBC, EBC, and DNT students.',
            link: 'https://yet.nta.ac.in',
            type: 'government',
            deadline: new Date(new Date().setMonth(new Date().getMonth() + 1)) // Future date
        },
        {
            _id: 'govt3',
            title: 'Post-Matric Scholarship for SC Students',
            description: 'Financial assistance for SC students pursuing post-matriculation studies in India.',
            link: 'https://socialjustice.gov.in/schemes/25',
            type: 'government',
            deadline: new Date(new Date().setMonth(new Date().getMonth() + 3)) // Future date
        },
        {
            _id: 'private1',
            title: 'Azim Premji University Foundation Grant',
            description: 'Grant for students from disadvantaged backgrounds pursuing higher education.',
            link: '#',
            type: 'private',
            deadline: new Date(new Date().setMonth(new Date().getMonth() + 4)) // Future date
        },
        {
            _id: 'private2',
            title: 'K.C. Mahindra Educational Trust Scholarship',
            description: 'Provides interest-free loans for postgraduate studies abroad.',
            link: 'https://www.kcmet.org/',
            type: 'private',
            deadline: new Date(new Date().setMonth(new Date().getMonth() + 6)) // Future date
        },
        {
            _id: 'mockExpired',
            title: '❌ EXPIRED - State Board Top Scholar Program',
            description: 'This scholarship application closed last month and should NOT be visible (Filtered by backend).',
            link: '#',
            type: 'government',
            deadline: new Date(new Date().setMonth(new Date().getMonth() - 1)) // Past date
        },
    ];

    fetch('/api/scholarships')
      .then(r=>r.json())
      .then(data=>{
        // Combine fetched data with local mock data (filtered to only show active schemes)
        const activeMockData = mockDataWithDeadlines.filter(m => !m.deadline || new Date(m.deadline) >= new Date());
        const finalData = [...data, ...activeMockData.filter(m => !data.some(d => d.title === m.title))];
        setList(finalData)
      })
      .catch(()=>{
        // Fallback: Use local mock data filtered for active schemes
        setList(mockDataWithDeadlines.filter(m => !m.deadline || new Date(m.deadline) >= new Date()))
      })
  },[])

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-blue-700">Scholarships & Aid Programs</h2>
      
      {/* Scholarship Schemes Section */}
      <section>
        <h3 className="text-2xl font-semibold mb-4 border-b pb-2">Official Scholarship Schemes (6 Items)</h3>
        <p className="text-gray-600 mb-4">Schemes with passed deadlines are automatically hidden from this list. Check the deadline carefully.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {list.map((s)=> (
            <div key={s._id} className="relative">
              {s.type === 'government' && (
                <span className="absolute top-0 right-0 bg-green-500 text-white text-xs font-semibold px-2 py-0.5 rounded-bl-lg">
                  Govt. Scheme
                </span>
              )}
              {/* Deadline Display */}
              {s.deadline && (
                 <span className="absolute top-0 left-0 bg-red-100 text-red-700 text-xs font-semibold px-2 py-0.5 rounded-br-lg border border-red-300">
                  Deadline: {formatDate(s.deadline)}
                </span>
              )}
              <ResourceCard 
                title={s.title} 
                desc={s.description} 
                link={s.link} 
              />
            </div>
          ))}
        </div>
      </section>
      
      {/* Quizzes and Assessments Section */}
      <section>
        <h3 className="text-2xl font-semibold mb-4 border-b pb-2">Quizzes & Assessments (4 Items)</h3>
        <p className="text-gray-600 mb-4">Test your knowledge and participate in official government quizzes for certificates and prizes.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {quizResources.map((q, index) => (
            <ResourceCard 
              key={index} 
              title={q.title} 
              desc={q.desc} 
              link={q.link} 
            />
          ))}
        </div>
      </section>
    </div>
  )
}