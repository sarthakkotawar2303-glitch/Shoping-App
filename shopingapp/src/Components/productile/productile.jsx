import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addtocart, removefromcart } from '../Store/slice-item'

export default function Productile({ item, loading }) {
    const dispatch = useDispatch()

    function handleAddtoCart() {
        dispatch(addtocart(item))
    }

    function handleRemovetoCart() {
        dispatch(removefromcart(item.id))
        console.log("removed")
    }

    const cart = useSelector(state => state.cart)

    return (
        <div className="border border-gray-300 rounded-lg p-4 bg-white flex flex-col justify-between">
            <div className="flex justify-center items-center mb-4 h-40 rounded">
                <img
                    src={item.image}
                    alt="items"
                    className="h-full object-contain"
                />
            </div>

            <div className="mb-3">
                <h2 className="text-base font-medium text-gray-800 mb-1">
                    {item.title}
                </h2>
                <span className="text-blue-600 font-semibold">{item.price}$</span>
            </div>

            <button
                onClick={() =>
                    cart.some(product => product.id === item.id)
                        ? handleRemovetoCart()
                        : handleAddtoCart()
                }
                className="mt-auto px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition"
            >
                {
                    cart.some(product => product.id === item.id)
                        ? "Remove From Cart"
                        : "Add To Cart"
                }
            </button>
        </div>
    )
}
