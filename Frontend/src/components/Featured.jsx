import React from 'react'

const Featured = () => {

    const FeaturedBooks = [
        {
            img: "/images/featured1.png"
        },
        {
            img: "/images/featured2.png"
        },
        {
            img: "/images/featured3.png"
        },
        {
            img: "/images/featured4.png"
        },
        {
            img: "/images/featured5.png"
        },
        {
            img: "/images/featured6.png"
        },
        {
            img: "/images/featured7.png"
        },
        {
            img: "/images/featured8.png"
        },
        {
            img: "/images/featured9.png"
        },
    ]

    return (
        <>
            <div className='w-[90%] mx-auto my-16'>
                <h2 className='pb-7 text-2xl text-red-600 font-semibold'>Featured Books</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 items-center w-full">
                    {FeaturedBooks.map((f) => (
                        <div key={f.img} className='book min-w-5 h-auto p-4 rounded-xl'>
                            <img src={f.img} alt="book" className='h-auto w-70 hover:scale-105 transition-all duration-500 rounded-xl' />
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default Featured
