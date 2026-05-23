import React from 'react'

const Footer = () => {
    return (
        <>
            <footer className='w-full bg-gradient-to-r from-red-700 via-red-600 to-red-700 text-white px-4 sm:px-6 lg:px-10 py-5 mt-10'>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 max-w-7xl mx-auto">

                    <span className='text-2xl sm:text-3xl font-bold bebas-neue-regular tracking-wide'>
                        BookStore
                    </span>

                    <p className='text-sm sm:text-base text-center font-medium'>
                        © 2026 All Rights Reserved
                    </p>
                </div>
            </footer>
        </>
    )
}

export default Footer
