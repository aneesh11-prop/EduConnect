import React, {useEffect, useState} from 'react'
import ResourceCard from '../components/ResourceCard'

export default function AidFinder(){
  const [list,setList]=useState([])
  useEffect(()=>{
    // fetch from backend - example
    fetch('/api/scholarships')
      .then(r=>r.json())
      .then(data=>setList(data))
      .catch(()=>setList([]))
  },[])

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Scholarships & Aid</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {list.length===0 && <div>No live entries. You can add sample data from backend.</div>}
        {list.map((s)=> (
          <ResourceCard key={s._id} title={s.title} desc={s.description} link={s.link} />
        ))}
      </div>
    </div>
  )
}
