export default function ResourceCard({title,desc,link}){
  return (
    <div className="border rounded p-4 shadow-sm">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm my-2">{desc}</p>
      {link && <a href={link} className="text-blue-600 underline">Open</a>}
    </div>
  )
}

