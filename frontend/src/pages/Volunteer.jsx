import React, {useState} from 'react'
export default function Volunteer(){
  const [form,setForm]=useState({name:'',phone:'',role:''})
  const submit=async(e)=>{
    e.preventDefault();
    await fetch('/api/volunteers',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(form)})
    alert('Thanks — volunteer saved (demo)')
  }
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Volunteer / Donate</h2>
      <form onSubmit={submit} className="max-w-md space-y-3">
        <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Full name" className="w-full border p-2"/>
        <input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="Phone" className="w-full border p-2"/>
        <input value={form.role} onChange={e=>setForm({...form,role:e.target.value})} placeholder="How would you help?" className="w-full border p-2"/>
        <button className="px-4 py-2 bg-green-600 text-white rounded">Sign up</button>
      </form>
    </div>
  )
}
