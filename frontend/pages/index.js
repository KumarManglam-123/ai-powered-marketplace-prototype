import { useState, useEffect } from 'react'
import axios from 'axios'
import UploadForm from '../components/UploadForm'
import ProductCard from '../components/ProductCard'

export default function Home() {
  const [products, setProducts] = useState([])

  useEffect(() => { fetchProducts() }, [])

  async function fetchProducts() {
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/products`)
    setProducts(res.data || [])
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">AI Marketplace for Artisans</h1>
      <UploadForm onUpload={fetchProducts} />
      <div className="grid grid-cols-3 gap-4 mt-6">
        {products.map(p => <ProductCard key={p._id} product={p} />)}
      </div>
    </div>
  )
}
