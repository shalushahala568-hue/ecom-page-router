"use client"
import Link from "next/link"
import { useRouter } from "next/router"
import { useCart } from "../context/CartContext"

export default function Navbar() {
  const router = useRouter()
  const { totalItems } = useCart()
  const isProductsPage = router.pathname.startsWith("/products")

  return (
    <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white shadow-lg sticky top-0 z-50 backdrop-blur-md">
      
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="text-2xl font-extrabold tracking-wide">
         Luxora
        </Link>

        {/* Search Bar */}
        {isProductsPage && (
          <form action="/products" className="flex gap-2 mx-10 flex-1">
            <input
              name="query"
              placeholder="Search products..."
              className="w-full px-4 py-2 rounded-lg bg-white/20 backdrop-blur-md border border-white/30 placeholder-white focus:outline-none focus:ring-2 focus:ring-white transition"
            />
            <button className="bg-white text-indigo-600 font-semibold px-4 py-2 rounded-lg hover:bg-gray-100 transition shadow">
              Search
            </button>
          </form>
        )}

        {/* Menu Links */}
        <div className="flex gap-8 items-center font-medium">
          <Link href="/products" className="hover:text-yellow-300 transition">
            Products
          </Link>
          <Link href="/about" className="hover:text-yellow-300 transition">
            About
          </Link>
          <Link href="/contact" className="hover:text-yellow-300 transition">
            Contact
          </Link>

          {/* Cart */}
          <Link href="/cart" className="relative hover:text-yellow-300 transition">
            Cart
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-4 bg-yellow-400 text-black text-xs px-2 py-0.5 rounded-full font-bold shadow">
                {totalItems}
              </span>
            )}
          </Link>
        </div>

      </div>
    </nav>
  )
}