import React, {useEffect,useState} from 'react'
export default function Noticeboard(){
  const [notices,setNotices]=useState([])
  useEffect(()=>{
    fetch('/api/notices').then(r=>r.json()).then(setNotices).catch(()=>setNotices([]))
  },[])
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Community Notices</h2>
      <ul className="space-y-3">
        {notices.map(n=> <li key={n._id} className="border p-3">{n.title} — {n.body}</li>)}
      </ul>
    </div>
  )
}
