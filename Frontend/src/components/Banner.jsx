import React from 'react'
import Reading from '/images/reading-img.jpg'

const Banner = () => {
    return (
        <>
            {/* <div className="banner w-full my-20">
                <div className="container flex items-center w-[90%] mx-auto rounded-2xl shadow-lg bg-white h-auto p-8">
                    <h2 className='text-5xl w-1/2 pr-5 text-wrap text-red-600 font-semibold'>One Stop For All The Books You Want To Publish & Read.</h2>

                    <img src={Reading} alt="reading" className='rounded-xl w-1/2'/>
                </div>
            </div> */}

            <div className="banner w-full my-10 sm:my-16 lg:my-20 px-4">

                <div className="container flex flex-col-reverse lg:flex-row items-center gap-10 w-full lg:w-[90%] mx-auto rounded-3xl shadow-xl bg-white p-6 sm:p-10 overflow-hidden">

                    {/* TEXT SECTION */}
                    <div className="w-full lg:w-1/2 flex flex-col gap-5 text-center lg:text-left">

                        <h2 className='text-3xl sm:text-4xl lg:text-5xl leading-tight text-red-600 font-bold'>
                            One Stop For All The Books You Want To Publish & Read.
                        </h2>

                        <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                            Discover amazing books, publish your own stories, and explore a world full of knowledge and creativity.
                        </p>
                    </div>

                    {/* IMAGE SECTION */}
                    <div className="w-full lg:w-1/2 flex justify-center">

                        <img
                            src={Reading}
                            alt="reading"
                            className='rounded-2xl w-full max-w-md lg:max-w-full object-cover shadow-lg'
                        />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Banner
