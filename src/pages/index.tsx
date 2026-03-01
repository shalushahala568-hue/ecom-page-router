import Link from "next/link"
import Head from "next/head"
export default function Home() {
  return (
    <>
      <Head>
        <title> Luxora | Home</title>
        <meta name="description" content="Modern Ecommerce Store" />
      </Head>
      <section className="flex flex-col items-center justify-center text-center min-h-[80vh] px-6">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
          Welcome to <span className="text-blue-600">Luxora</span>
        </h1>
        <p className="text-gray-600 text-lg max-w-xl mb-10">
          Discover premium products at the best prices with fast and reliable delivery.
        </p>
        <Link
          href="/products"
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl text-lg transition shadow-md hover:shadow-lg"
        >
          Shop Now
        </Link>
      </section>
    </>
  )
}


