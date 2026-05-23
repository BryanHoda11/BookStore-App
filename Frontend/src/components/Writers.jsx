import React from 'react'

const Writers = () => {
  const Writers = [
    {
      name: "Alice Walker",
      img: "/images/writer1.png"
    },
    {
      name: "Ian McEwan",
      img: "/images/writer2.png"
    },
    {
      name: "J.K. Rowling",
      img: "/images/writer3.png"
    },
    {
      name: "Jonathan Franzen",
      img: "/images/writer4.png"
    },
    {
      name: "Donna Tartt",
      img: "/images/writer5.png"
    },
    {
      name: "Michael Chabon",
      img: "/images/writer6.png"
    },
    {
      name: "Neil Gaiman",
      img: "/images/writer7.png"
    },
    {
      name: "Maaza Mengiste",
      img: "/images/writer8.png"
    },
  ];

  return (
    <>
      <div className='w-[90%] mx-auto my-16 px-4'>

        <h2 className='pb-10 text-2xl sm:text-3xl text-red-600 font-bold text-center sm:text-left'>Writers & Authors</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {Writers.map((w, index) => (

            <div key={w.img} className='relative bg-white rounded-3xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 p-6 flex flex-col items-center text-center overflow-hidden'>
              <span className='absolute top-2 left-4 text-6xl font-bold text-red-100 opacity-80 bebas-neue-regular'>{index + 1}</span>
              <img src={w.img} alt="writer" className='w-40 h-40 sm:w-44 sm:h-44 object-cover rounded-full border-4 border-red-100 shadow-lg z-10' />
              <div className="mt-5 z-10">
                <h3 className='text-xl font-semibold text-gray-800'> {w.name || "Famous Writer"}</h3>
                <p className='text-red-500 mt-1 font-medium'> Author & Writer </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default Writers
