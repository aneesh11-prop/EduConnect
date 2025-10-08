import React from 'react'
export default function LearningHub(){
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Learning Hub</h2>
      <p>Offline-friendly video lessons and PDFs. Volunteers can upload content from the Volunteer panel.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div className="border p-4">Math basics — Download PDF</div>
        <div className="border p-4">Reading in local language — Video (offline cache)</div>
      </div>
    </div>
  )
}
