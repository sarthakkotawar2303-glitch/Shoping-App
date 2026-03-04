import React from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
    return (
        <header className="bg-white shadow-md">
            <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
                <Link to="/Home" className="text-2xl font-bold text-blue-600 hover:text-blue-800 transition duration-300">
                    Shoping App
                </Link>
                <ul className="flex gap-6 text-lg font-medium text-gray-700">
                    <li>
                        <Link to="/Home" className="hover:text-blue-600 transition duration-300">
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link to="/Cart" className="hover:text-blue-600 transition duration-300">
                            Cart
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    )
}
