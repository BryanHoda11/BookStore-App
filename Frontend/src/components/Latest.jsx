import React from 'react'

const Latest = () => {
  const Books = [
    {
      img: "/images/Book1.png",
      title: "Ratan Tata : A life"
    },
    {
      img: "/images/Book2.png",
      title: "The Power of Your Subconscious Mind"
    },
    {
      img: "/images/Book3.png",
      title: "Never Lost - Novel"
    },
  ]

  return (
    <>
      <div className='w-[90%] mx-auto mt-16'>
        <h2 className='pb-7 text-2xl text-red-600 font-semibold'>Latest Releases</h2>
        <div className="flex flex-wrap items-center gap-7 justify-around w-full">
          {Books.map((b) => (
            <div key={b.title} className='book min-w-5 h-auto bg-white p-4 rounded-xl flex flex-col items-center text-center shadow-2xl gap-3'>
              <img key={b.title} src={b.img} alt="book" className='h-auto w-62.5' />

              <p className='text-lg font-semibold pt-3 text-red-600'>{b.title}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default Latest
