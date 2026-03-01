import { useEffect, useState } from "react"
import { useRouter } from "next/router"
import { ProductsService } from "@/services/products-service"
import ProductGrid from "@/components/ProductList"
import LoadingSpinner from "@/components/LoadingSpinner"
import { Product } from "@/types/product"

export default function Products() {
  const router = useRouter()
  const { title } = router.query
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true)
      try {
        const data = await ProductsService.getProducts()
        const filtered =
          typeof title === "string"
            ? data.filter(product =>
                product.title
                  .toLowerCase()
                  .includes(title.toLowerCase())
              )
            : data
        setProducts(filtered)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [title])

  if (loading) return <LoadingSpinner />

  return (
    <section className="min-h-screen px-6 py-12 bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100">
      
      <div className="max-w-7xl mx-auto">
        
        <h2 className="text-4xl font-extrabold mb-10 text-center bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent">
          All Products
        </h2>

        <ProductGrid products={products} />

      </div>

    </section>
  )
}