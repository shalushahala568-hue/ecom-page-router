import Link from "next/link"
import Image from "next/image"
import AddToCartButton from "./AddToCartButton"

export default function ProductCard({ product }: any) {
  return (
    <div className="bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-gray-200 hover:shadow-2xl hover:scale-105 transition duration-300">
      
      <Link href={`/products/${product.id}`}>
        <Image
          src={product.image}
          alt={product.title}
          width={200}
          height={200}
          className="mx-auto object-contain h-40 transition-transform duration-300 hover:scale-110"
        />
        
        <h3 className="mt-4 font-semibold line-clamp-2 text-gray-800">
          {product.title}
        </h3>
      </Link>

      <p className="text-pink-600 font-bold mt-3 text-lg">
        ${product.price}
      </p>

      <AddToCartButton product={product} />

    </div>
  )
}