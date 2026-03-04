import React, { useEffect, useState } from 'react'
import Productile from '../productile/productile'
// import { useDispatch } from 'react-redux'

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  

  async function fetchProduct() {
    setLoading(true)
    const res = await fetch('https://fakestoreapi.com/products')
    const data = await res.json()
    console.log(data)
    if (data && data.length) {
      setLoading(false)
      setProducts(data)
    }
  }

  useEffect(() => {
    fetchProduct()
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="mb-8">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-12 h-12 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
          </div>
        ) : null}
      </div>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products && products.length ? (
          products.map((item) => (
            <Productile key={item.id} item={item} loading={loading} />
          ))
        ) : null}
      </div>
    </div>
  )
}
