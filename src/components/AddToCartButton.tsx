"use client"
import { useCart } from "@/context/CartContext"

export default function AddToCartButton({ product }: any) {
  const { addToCart } = useCart()

  return (
    <button
      onClick={() => addToCart(product)}
      className="mt-4 w-full bg-gradient-to-r from-indigo-500 to-pink-500 hover:from-pink-500 hover:to-indigo-500 text-white py-3 rounded-xl transition duration-300 shadow-md hover:shadow-xl active:scale-95"
    >
      Add to Cart
    </button>
  )
}