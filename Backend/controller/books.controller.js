import Books from "../model/books.model.js";

export const getBooks = async (req, res) => {
    try {
        const books = await Books.find()
        res.status(200).json(books)
    } catch (error) {
        console.log("Error", error)
        res.status(500).json(error)
    }
}

export const publishBook = async (req, res) => {
    try {
        console.log("BODY:", req.body);
        console.log("FILE:", req.file);

        const { title, price, description, author, category } = req.body;

        if (!req.file) {
            return res.status(400).json({ message: "Image is required" });
        }

        const existingBook = await Books.findOne({ title });
        if (existingBook) {
            return res.status(400).json({ message: "Book already exists" });
        }

        const createBook = new Books({
            title,
            price,
            description,
            author,
            category,
            image: req.file.filename   // ✅ ONLY here
        });

        await createBook.save();

        res.status(201).json({ message: "Book published successfully!" });

    } catch (error) {
        console.log("Error:", error.message);
        res.status(500).json({ message: "Server error" });
    }
};