export default function ProductCard({ product }) {
  return (
    <div className="border p-4 rounded">
      <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover mb-2" />
      <h3 className="font-bold">{product.name}</h3>
      <p className="text-sm mt-2">{product.description}</p>
    </div>
  )
}
