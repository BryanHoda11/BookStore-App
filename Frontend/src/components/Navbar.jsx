import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FaPlus } from "react-icons/fa6";

const Navbar = () => {
    return (
        <>
            <nav className='w-full sticky top-0 z-50 bg-white shadow-sm px-4 sm:px-6 lg:px-10 py-4'>

                <div className='flex items-center justify-between'>

                    <Link to='/'>
                        <div className="text-2xl sm:text-3xl font-bold text-red-500 bebas-neue-regular">
                            BookStore
                        </div>
                    </Link>

                    <ul className='hidden md:flex items-center gap-8 text-gray-700 font-medium'>
                        <li>
                            <a href="#latest" className='hover:text-red-500 transition'>
                                Latest Release
                            </a>
                        </li>

                        <li>
                            <a href="#featured" className='hover:text-red-500 transition'>
                                Featured
                            </a>
                        </li>

                        <li>
                            <a href="#writers" className='hover:text-red-500 transition'>
                                Our Writers
                            </a>
                        </li>
                    </ul>

                    {/* BUTTONS */}
                    <div className="flex items-center gap-2 sm:gap-3">

                        <Link to='/Books'>
                            <button className='bg-red-500 text-white px-4 sm:px-5 py-2 rounded-xl hover:bg-red-600 transition text-sm sm:text-base cursor-pointer'>
                                Books
                            </button>
                        </Link>

                        <Link to='/Publish'>
                            <button className='px-4 sm:px-5 py-2 text-sm rounded-xl border border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300 font-semibold cursor-pointer flex items-center gap-2'>
                                <span className="hidden sm:block">Publish</span>
                                <FaPlus />
                            </button>
                        </Link>
                    </div>
                </div>

                <ul className='flex md:hidden items-center justify-center gap-5 pt-4 text-sm font-medium text-gray-700 overflow-x-auto whitespace-nowrap'>

                    <li>
                        <a href="#latest" className='hover:text-red-500 transition'>
                            Latest
                        </a>
                    </li>

                    <li>
                        <a href="#featured" className='hover:text-red-500 transition'>
                            Featured
                        </a>
                    </li>

                    <li>
                        <a href="#writers" className='hover:text-red-500 transition'>
                            Writers
                        </a>
                    </li>
                </ul>
            </nav>
        </>
    )
}

export default Navbar
