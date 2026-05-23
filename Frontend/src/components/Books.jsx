import React from 'react'
import { useState, useEffect } from 'react'
import axios from "axios"

const Books = () => {
    const [Books, setBooks] = useState([]);
    const [SearchBook, setSearchBook] = useState("");

    useEffect(() => {
        const getBooks = async () => {
            try {
                const res = await axios.get("http://localhost:3000/books")
                console.log("Books", res.data)
                setBooks(res.data)
            } catch (error) {
                console.log("Error fetching books", error)
            }
        }

        getBooks()
    }, [])

    return (
        <>
            <div className="main-container w-[85%] mx-auto py-10 px-6">
                <div className="header flex flex-col md:flex-row items-center w-full justify-between">
                    <h2 className='text-center text-3xl text-red-500 font-semibold py-5'>Published Books</h2>

                    <div className="search max-md:w-full">
                        <input type="text" value={SearchBook} onChange={(e) => setSearchBook(e.target.value)} name="searchBook" placeholder='Search Book...' className='w-full border border-gray-300 w-full rounded-xl px-3 py-2' />
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 my-4 justify-center">
                    {[...Books].reverse().filter((b) =>
                        b.title.toLowerCase().includes(SearchBook.toLowerCase()) ||
                        b.author.toLowerCase().includes(SearchBook.toLowerCase())
                    ).map((b) => (
                        <div key={b._id} className="group bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col">

                            <div className="relative w-full h-72 overflow-hidden bg-gray-100">

                                <img src={`http://localhost:3000/uploads/${b.image}`} alt={b.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />

                                <div className="absolute top-4 right-4 bg-red-500 text-white text-sm font-semibold px-4 py-1 rounded-full shadow-md">₹{b.price}</div>
                            </div>

                            <div className="p-5 flex flex-col gap-4 flex-grow">

                                <div>
                                    <h2 className="text-xl font-bold text-gray-800 line-clamp-1">
                                        {b.title}
                                    </h2>

                                    <p className="text-sm text-gray-500 mt-1">
                                        by {b.author}
                                    </p>
                                </div>

                                <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                                    {b.description}
                                </p>

                                <div className="mt-auto pt-3">
                                    {b.category ? (<span className="bg-red-100 text-red-600 text-xs font-semibold px-3 py-1 rounded-full">
                                        {b.category}
                                    </span>) : ""}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default Books
