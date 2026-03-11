import express from "express"
import {createEvent,getEvents,addGalleryImage} from "../controllers/eventController.js"

const router = express.Router()

router.post("/create",createEvent)

router.get("/",getEvents)

router.post("/gallery/:id",addGalleryImage)

export default router