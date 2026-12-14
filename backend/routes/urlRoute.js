import express from "express"
import { shortnerUrl, ShortUrlRecieve } from "../controllers/urlController.js";

const router=express.Router();
router.post("/shortner",shortnerUrl)
router.get("/:shortUrl",ShortUrlRecieve)

export default router;