import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import Cartile from '../cartile/Cartile'

export default function Cart() {
    const { cart } = useSelector(state => state)
    const [totalCart, setTotalCart] = useState(0)
    console.log(cart)

    useEffect(() => {
        setTotalCart(cart.reduce((acc, curr) => acc + curr.price, 0))
    }, [cart])

    return (
        <div className="container mx-auto px-4 py-8">
            {
                cart && cart.length ? (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                            {
                                cart.map((cartitem) => {
                                    return <Cartile key={cartitem.id} cartitem={cartitem} />
                                })
                            }
                        </div>

                        <div className="mt-8 p-6 border rounded-lg shadow-md bg-white">
                            <h1 className="text-2xl font-semibold text-gray-800 mb-4">Your Cart Summary</h1>
                            <p className="flex justify-between mb-2 text-lg text-gray-700">
                                <span>Total Item:</span>
                                <span>{cart.length}</span>
                            </p>
                            <p className="flex justify-between text-lg text-gray-700">
                                <span>Total Amount:</span>
                                <span>₹{totalCart.toFixed(2)}</span>
                            </p>
                        </div>
                    </>
                ) : (
                    <div className="text-center py-16">
                        <p className="text-2xl font-medium text-gray-600 mb-6">Your Cart Is Empty</p>
                        <button className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition">
                            <Link to={'/Home'}>Shop Now</Link>
                        </button>
                    </div>
                )
            }
        </div>
    )
}
