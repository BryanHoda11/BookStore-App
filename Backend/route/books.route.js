import express from "express";
import { getBooks } from "../controller/books.controller.js";
import { publishBook } from "../controller/books.controller.js";
import { upload } from "../middleware/multer.js";

const router = express.Router();

router.get("/" , getBooks)
// router.post("/publish" , publishBook)
router.post("/publish", upload.single("image"), publishBook)

export default router