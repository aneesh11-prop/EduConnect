import React, { useEffect, useState } from 'react';
import ResourceCard from '../components/ResourceCard';

export default function LearningHub() {
  const [resources, setResources] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredResources, setFilteredResources] = useState([]);

  // Mock data expanded: 10 PDFs and 10 Videos
  const mockResources = [
    // --- 10 PDF RESOURCES (Notes/Chapters) ---
    {
      _id: 'p1',
      title: 'Class 12 Physics Chapter 1: Electrostatics Notes (NCERT PDF)',
      description: 'Official Chapter PDF from the NCERT Class 12 Physics textbook for quick revision.',
      link: 'https://ncert.nic.in/textbook/pdf/leph101.pdf', // REAL NCERT PDF link
      type: 'pdf',
      topic: 'Science',
      createdAt: new Date('2025-10-25')
    },
    {
      _id: 'p2',
      title: 'Class 10 History Chapter: The Rise of Nationalism in Europe (PDF Summary)',
      description: 'Downloadable PDF chapter covering the initial stages of modern history for board exam preparation.',
      link: 'https://ncert.nic.in/textbook/pdf/iess401.pdf', // REAL NCERT PDF link
      type: 'pdf',
      topic: 'History',
      createdAt: new Date('2025-10-23')
    },
    {
      _id: 'p3',
      title: 'Class 11 Biology Chapter: Cell - The Unit of Life (Study Notes PDF)',
      description: 'Essential PDF chapter notes on the structure and function of the cell, crucial for competitive exams.',
      link: 'https://ncert.nic.in/textbook/pdf/kebo108.pdf', // REAL NCERT PDF link
      type: 'pdf',
      topic: 'Science',
      createdAt: new Date('2025-10-21')
    },
    {
      _id: 'p4',
      title: 'Class 9 Math Notes: Polynomials (Quick Revision)',
      description: 'Handy PDF notes covering key concepts, formulas, and theorems for the Polynomials chapter.',
      link: 'https://ncert.nic.in/textbook/pdf/jemh102.pdf', // NCERT Math Class 9 Chapter PDF
      type: 'pdf',
      topic: 'Math',
      createdAt: new Date('2025-10-19')
    },
    {
      _id: 'p5',
      title: 'CBSE Sample Paper: Class 12 Chemistry (2024-25)',
      description: 'Official CBSE practice paper with marking scheme for the current academic session.',
      link: 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2024_25/Chemistry-SQP-24-25.pdf', // REAL CBSE Sample Paper
      type: 'pdf',
      topic: 'Science',
      createdAt: new Date('2025-10-17')
    },
    {
      _id: 'p6',
      title: 'Class 10 Economics: Development Chapter PDF',
      description: 'NCERT chapter PDF covering concepts of national development and economic indicators.',
      link: 'https://ncert.nic.in/textbook/pdf/jess101.pdf', // NCERT Economics Class 10 Chapter PDF
      type: 'pdf',
      topic: 'Social Science',
      createdAt: new Date('2025-10-15')
    },
    {
      _id: 'p7',
      title: 'English Grammar Guide: Parts of Speech (PDF)',
      description: 'A concise guide to nouns, verbs, adjectives, and adverbs for general English proficiency.',
      link: 'https://www.testbook.com/grammar-pdf', // Placeholder for a free grammar PDF
      type: 'pdf',
      topic: 'Language',
      createdAt: new Date('2025-10-13')
    },
    {
      _id: 'p8',
      title: 'Competitive Exam: Ratio and Proportion Formulas',
      description: 'Quick reference sheet with essential formulas and shortcut methods for competitive math exams.',
      link: '#', 
      type: 'pdf',
      topic: 'Math',
      createdAt: new Date('2025-10-11')
    },
    {
      _id: 'p9',
      title: 'Indian Polity Notes: Fundamental Rights',
      description: 'Detailed study notes covering Articles 12-35 of the Indian Constitution.',
      link: '#', 
      type: 'pdf',
      topic: 'History',
      createdAt: new Date('2025-10-09')
    },
    {
      _id: 'p10',
      title: 'Geography: Water Resources Chapter Summary',
      description: 'Summary PDF of the Class 10 Geography chapter on conservation and management of water.',
      link: 'https://ncert.nic.in/textbook/pdf/jess303.pdf', // NCERT Geography Class 10 Chapter PDF
      type: 'pdf',
      topic: 'Social Science',
      createdAt: new Date('2025-10-07')
    },
    
    // --- 10 VIDEO RESOURCES (Tutorials) ---
    {
      _id: 'v1',
      title: 'NPTEL: Introduction to Data Structures and Algorithms',
      description: 'Introductory video lecture from a free online course by IIT faculty on essential Computer Science topics.',
      link: 'https://www.youtube.com/watch?v=zWg7U0OEAoE', // WORKING NPTEL Video Link
      type: 'video',
      topic: 'Technology',
      createdAt: new Date('2025-10-24')
    },
    {
      _id: 'v2',
      title: 'Calculus: Introduction to Derivatives (Khan Academy)',
      description: 'Video tutorial explaining the fundamental concept and rules of differentiation.',
      link: 'https://www.youtube.com/watch?v=N2PpRnFqnqY', // WORKING Khan Academy Video Link
      type: 'video',
      topic: 'Math',
      createdAt: new Date('2025-10-22')
    },
    {
      _id: 'v3',
      title: 'English Grammar: Learn ALL 12 Tenses (ChetChat)',
      description: 'Detailed video lesson for mastering all verb tenses for verbal proficiency and competitive English.',
      link: 'https://www.youtube.com/watch?v=MwQdQI7valM', // WORKING Educational YouTube Link
      type: 'video',
      topic: 'Language',
      createdAt: new Date('2025-10-20')
    },
    {
      _id: 'v4',
      title: 'Physics Numericals: Current Electricity Explained',
      description: 'Step-by-step video solution for difficult problems on Ohm\'s law and series/parallel circuits.',
      link: 'https://www.youtube.com/watch?v=mock_physics_numerical', // Placeholder for a real video
      type: 'video',
      topic: 'Science',
      createdAt: new Date('2025-10-18')
    },
    {
      _id: 'v5',
      title: 'History: Causes of the First World War',
      description: 'Animated video explaining the key long-term and immediate causes of WWI.',
      link: 'https://www.youtube.com/watch?v=mock_ww1_history', // Placeholder for a real video
      type: 'video',
      topic: 'History',
      createdAt: new Date('2025-10-16')
    },
    {
      _id: 'v6',
      title: 'Coding Basics: Introduction to Python Programming',
      description: 'First video in a series covering variables, loops, and conditional statements in Python.',
      link: 'https://www.youtube.com/watch?v=mock_python_intro', // Placeholder for a real video
      type: 'video',
      topic: 'Technology',
      createdAt: new Date('2025-10-14')
    },
    {
      _id: 'v7',
      title: 'Chemistry: Balancing Redox Reactions Tutorial',
      description: 'In-depth tutorial on balancing complex redox reactions using the ion-electron method.',
      link: 'https://www.youtube.com/watch?v=mock_redox_chemistry', // Placeholder for a real video
      type: 'video',
      topic: 'Science',
      createdAt: new Date('2025-10-12')
    },
    {
      _id: 'v8',
      title: 'Biology: Human Digestive System Animation',
      description: 'High-quality animation demonstrating the process of digestion from mouth to large intestine.',
      link: 'https://www.youtube.com/watch?v=mock_digestive_system', // Placeholder for a real video
      type: 'video',
      topic: 'Science',
      createdAt: new Date('2025-10-10')
    },
    {
      _id: 'v9',
      title: 'Mental Math Tricks: Fast Multiplication',
      description: 'Learn simple tricks to multiply large numbers without a calculator.',
      link: 'https://www.youtube.com/watch?v=mock_mental_math', // Placeholder for a real video
      type: 'video',
      topic: 'Math',
      createdAt: new Date('2025-10-08')
    },
    {
      _id: 'v10',
      title: 'Career Guidance: Preparing for Government Jobs (UPSC/SSC)',
      description: 'Expert advice on creating a study plan and resource list for competitive government exams.',
      link: 'https://www.youtube.com/watch?v=mock_govt_jobs', // Placeholder for a real video
      type: 'video',
      topic: 'General',
      createdAt: new Date('2025-10-06')
    },
  ];

  // 1. Fetch Resources
  useEffect(() => {
    fetch('/api/resources')
      .then(r => r.json())
      .then(data => {
        // Combine fetched data with local mock data for a rich demo
        const combinedData = [...data, ...mockResources.filter(m => !data.some(d => d._id === m._id))];
        setResources(combinedData);
      })
      .catch(() => {
        // Fallback to only mock data if API fails
        setResources(mockResources);
      });
  }, []);

  // 2. Implement Search/Filter Logic
  useEffect(() => {
    const lowerCaseSearch = searchTerm.toLowerCase();
    
    const results = resources.filter(resource => {
      const matchTitle = resource.title.toLowerCase().includes(lowerCaseSearch);
      const matchDesc = resource.description.toLowerCase().includes(lowerCaseSearch);
      const matchTopic = (resource.topic || '').toLowerCase().includes(lowerCaseSearch);
      
      return matchTitle || matchDesc || matchTopic;
    });

    setFilteredResources(results);
  }, [searchTerm, resources]);
  
  // Helper to categorize resources
  const pdfs = filteredResources.filter(r => r.type === 'pdf');
  const videos = filteredResources.filter(r => r.type === 'video');

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-teal-700">Learning Hub</h2>
      <p className="text-lg text-gray-600">Access free educational material including downloadable PDFs and instructional videos.</p>

      {/* Search Bar Implementation */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search resources by title, topic (Math, Science, History), or keywords..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500 shadow-sm"
        />
      </div>

      {filteredResources.length === 0 && (
          <div className="text-center text-gray-500 py-12">
              No resources found matching "{searchTerm}".
          </div>
      )}

      {/* PDFs Section */}
      <section>
        <h3 className="text-2xl font-semibold mb-4 border-b pb-2 text-gray-800 flex justify-between items-center">
          Study Materials (10 Notes/PDFs)
          <span className="text-sm font-normal text-teal-600">({pdfs.length} items)</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pdfs.map(r => (
            <ResourceCard 
              key={r._id} 
              title={r.title} 
              desc={`Topic: ${r.topic} | ${r.description}`}
              link={r.link} 
              linkText="Download/View PDF"
            />
          ))}
        </div>
      </section>

      {/* Videos Section */}
      <section>
        <h3 className="text-2xl font-semibold mb-4 border-b pb-2 text-gray-800 flex justify-between items-center">
          Video Tutorials (10 Videos)
          <span className="text-sm font-normal text-teal-600">({videos.length} items)</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map(r => (
            <ResourceCard 
              key={r._id} 
              title={r.title} 
              desc={`Topic: ${r.topic} | ${r.description}`}
              link={r.link} 
              linkText="Watch Video"
            />
          ))}
        </div>
      </section>
    </div>
  );
}