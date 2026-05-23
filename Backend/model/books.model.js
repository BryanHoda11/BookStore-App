import mongoose from "mongoose";

const booksSchema = mongoose.Schema({
    image: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true,
        trim: true
    },
    price: {
        type: Number,
        required: true
    },
    description: {
        type: String,
    },
    author: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
});

const Books = mongoose.model("Books", booksSchema)

export default Books;