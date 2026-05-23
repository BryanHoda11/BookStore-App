import React from 'react'
import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom'
import { RiArrowGoBackFill } from "react-icons/ri";
import { LuChevronsRight } from "react-icons/lu";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Publish = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        image: "",
        title: "",
        price: "",
        description: "",
        category: "",
        author: ""
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = new FormData();

        data.append("image", formData.image);
        data.append("title", formData.title);
        data.append("price", formData.price);
        data.append("description", formData.description);
        data.append("author", formData.author);
        data.append("category", formData.category);

        try {
            const response = await axios.post(
                "http://localhost:3000/books/publish",
                data,
                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }
            );

            toast.success("Book Published!");

            setFormData({
                image: "",
                title: "",
                price: "",
                description: "",
                category: "",
                author: ""
            });

            navigate("/Books");

        } catch (error) {
            console.error(error.response?.data);
            alert(error.response?.data?.message || "Error publishing book");
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleFileUpload = (e) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.files[0]
        }));
    };

    return (
        <>
            <div className="publish-container mx-auto relative my-4">

                <div className="h-auto mx-auto w-full  rounded-xl shadow-lg py-3 px-3">
                    <div className="header bg-red-500 px-3 py-3 rounded-xl text-center text-white">
                        <h3>PUBLISH BOOK</h3>
                    </div>

                    <form onSubmit={handleSubmit} action="" className='p-4'>
                        <div className="flex flex-col gap-2 my-3">
                            <label htmlFor="">Book Poster <span className='text-red-500'>*</span></label>

                            <div className="relative w-full">
                                <input type="file" name="image" onChange={handleFileUpload} id="image" required className='w-full border border-gray-300 file:hidden rounded-xl px-3 py-2' />
                                <button type="button" onClick={() => document.getElementById("image").click()} className="px-4 py-1 w-fit absolute top-1/2 -translate-y-1/2 right-2 text-red-500 underline rounded-lg cursor-pointer font-semibold transition-all duration-300">Browse</button>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center w-full gap-3">
                            <div className="flex flex-col w-full gap-2">
                                <label htmlFor="">Book Title <span className='text-red-500'>*</span></label>
                                <input type="title" name="title" required value={formData.title} onChange={handleChange} id="title" placeholder='Title of the Book' className='w-full border border-gray-300 rounded-xl px-3 py-2' />
                            </div>

                            <div className="flex flex-col w-full gap-2">
                                <label htmlFor="">Author Name <span className='text-red-500'>*</span></label>
                                <input type="text" name="author" required value={formData.author} onChange={handleChange} id="author" placeholder='Author / Writer of the Book' className='w-full border border-gray-300 rounded-xl px-3 py-2' />
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center w-full gap-3">
                            <div className="flex flex-col w-full gap-2">
                                <label>
                                    Book Category <span className='text-red-500'>*</span>
                                </label>

                                <select name="category" required value={formData.category} onChange={handleChange} className='w-full border border-gray-300 rounded-xl px-3 py-2 bg-white'>
                                    <option value="">Select Category</option>

                                    <option value="Fantasy">Fantasy</option>
                                    <option value="Science Fiction">
                                        Science Fiction
                                    </option>
                                    <option value="Mystery">
                                        Mystery
                                    </option>
                                    <option value="Romance">
                                        Romance
                                    </option>
                                    <option value="Horror">
                                        Horror
                                    </option>
                                    <option value="Biography">
                                        Biography
                                    </option>
                                </select>
                            </div>
                            <div className="flex flex-col w-full gap-2 my-3">
                                <label htmlFor="">Book Price <span className='text-red-500'>*</span></label>
                                <input type="number" min="0" required name="price" value={formData.price} onChange={handleChange} id="price" placeholder='Enter Amount' className='w-full border border-gray-300 rounded-xl px-3 py-2' />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2 my-3">
                            <label htmlFor="">Book Description</label>
                            <textarea name="description" id="desc" value={formData.description} onChange={handleChange} placeholder='Describe the book...' className='w-full border border-gray-300 rounded-xl px-3 py-2 h-25'></textarea>
                        </div>

                        <button type='submit' className='w-fit flex items-center gap-2 hover:gap-3 px-6 py-2 mt-6 text-sm rounded-lg border border-red-700 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300 font-semibold cursor-pointer'>Publish <LuChevronsRight /></button>
                    </form>
                </div>

            </div>
        </>
    )
}

export default Publish
