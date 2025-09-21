import { useState } from 'react'
import axios from 'axios'

export default function UploadForm({ onUpload }) {
  const [name, setName] = useState('')
  const [image, setImage] = useState(null)
  const [desc, setDesc] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    const form = new FormData()
    form.append('name', name)
    if (image) form.append('image', image)
    form.append('short', desc)

    await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/products`, form, { headers: { 'Content-Type': 'multipart/form-data' } })
    setName(''); setImage(null); setDesc('')
    if (onUpload) onUpload()
  }

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded">
      <input value={name} onChange={e=>setName(e.target.value)} placeholder="Product name" className="block mb-2" />
      <input type="file" accept="image/*" onChange={e=>setImage(e.target.files[0])} className="block mb-2" />
      <input value={desc} onChange={e=>setDesc(e.target.value)} placeholder="One-line about the product" className="block mb-2" />
      <button className="px-4 py-2 border rounded">Upload</button>
    </form>
  )
}
