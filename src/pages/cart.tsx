import Head from "next/head"
import Image from "next/image"
import { useCart } from "@/context/CartContext"

export default function CartPage() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    totalPrice,
  } = useCart()

  return (
    <>
      <Head>
        <title>Cart | Ecom</title>
      </Head>

      <section className="min-h-screen px-6 py-16 bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100">
        
        <div className="max-w-5xl mx-auto">
          
          <h1 className="text-4xl font-extrabold mb-12 text-center bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent">
            Your Cart
          </h1>

          {cart.length === 0 && (
            <div className="text-center text-gray-600 text-lg">
              Your cart is empty.
            </div>
          )}

          <div className="space-y-6">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-md border hover:shadow-xl transition"
              >
                {/* LEFT */}
                <div className="flex items-center gap-6">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={100}
                    height={100}
                    className="object-contain"
                  />
                  <div>
                    <h3 className="font-semibold text-lg">
                      {item.title}
                    </h3>
                    <p className="text-gray-600">
                      ${item.price}
                    </p>
                  </div>
                </div>

                {/* RIGHT */}
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    className="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
                  >
                    -
                  </button>

                  <span className="font-semibold text-lg">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => increaseQuantity(item.id)}
                    className="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
                  >
                    +
                  </button>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-600 font-medium hover:underline ml-4"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* TOTAL */}
          {cart.length > 0 && (
            <div className="mt-12 text-right">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent">
                Total: ${totalPrice.toFixed(2)}
              </h2>
            </div>
          )}

        </div>

      </section>
    </>
  )
}