import React from 'react'
import { useDispatch } from 'react-redux'
import { removefromcart } from '../Store/slice-item'

export default function Cartile({ cartitem }) {
    const dispatch = useDispatch()

    function handleRemove() {
        dispatch(removefromcart(cartitem.id))
    }

    return (
        <div className="flex flex-col items-center border rounded-lg shadow p-4 bg-white hover:shadow-lg transition">
            <div className="w-full h-48 flex items-center justify-center mb-4">
                <img
                    src={cartitem.image}
                    alt={cartitem.title}
                    className="max-h-full object-contain"
                />
            </div>
            <div className="text-center mb-4">
                <h1 className="text-lg font-semibold text-gray-800 mb-2">{cartitem?.title}</h1>
                <p className="text-blue-600 font-bold text-xl">₹{cartitem?.price}</p>
            </div>
            <button
                onClick={handleRemove}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
            >
                Remove from Cart
            </button>
        </div>
    )
}
