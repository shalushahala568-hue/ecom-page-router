"use client"
import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white mt-20">

      {/* Back To Top */}
      <div
        className="text-center py-3 bg-black/20 cursor-pointer hover:bg-black/30 transition"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        Back to Top ↑
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8">

        <div>
          <h3 className="font-semibold mb-4 text-lg">Shop</h3>
          <Link href="/products" className="block hover:underline">
            Products
          </Link>
        </div>

        <div>
          <h3 className="font-semibold mb-4 text-lg">Company</h3>
          <Link href="/about" className="block hover:underline">
            About
          </Link>
        </div>

        <div>
          <h3 className="font-semibold mb-4 text-lg">Support</h3>
          <Link href="/contact" className="block hover:underline">
            Contact
          </Link>
        </div>

        <div>
          <h3 className="font-semibold mb-4 text-lg">Account</h3>
          <Link href="/cart" className="block hover:underline">
            Cart
          </Link>
        </div>

      </div>

      {/* Bottom */}
      <div className="text-center py-4 border-t border-white/30 text-sm">
        © {new Date().getFullYear()} Luxora. All rights reserved.
      </div>

    </footer>
  )
}