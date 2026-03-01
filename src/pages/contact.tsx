import Head from "next/head"

export default function Contact() {
  return (
    <>
      <Head>
        <title>Contact | Ecom</title>
        <meta name="description" content="Contact Ecom support team" />
      </Head>

      <section className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 py-16 px-6">
        
        <div className="max-w-3xl mx-auto">
          
          <h1 className="text-4xl font-extrabold mb-6 text-center bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent">
            Contact Us
          </h1>

          <p className="text-gray-600 text-center mb-12">
            Have questions or need assistance? We’re here to help.
          </p>

          <form className="bg-white/80 backdrop-blur-md shadow-xl rounded-2xl p-8 space-y-6 border">
            
            {/* Name */}
            <div>
              <label className="block mb-2 font-medium">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block mb-2 font-medium">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block mb-2 font-medium">
                Message
              </label>
              <textarea
                rows={5}
                placeholder="Write your message..."
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              ></textarea>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-500 to-pink-500 hover:opacity-90 text-white py-3 rounded-xl font-semibold transition shadow-md"
            >
              Send Message
            </button>

          </form>

        </div>

      </section>
    </>
  )
}