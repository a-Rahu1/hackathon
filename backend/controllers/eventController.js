import Event from "../models/Event.js"

export const createEvent = async (req,res)=>{

try{

const event = new Event(req.body)

await event.save()

res.status(201).json(event)

}catch(err){

res.status(500).json(err)

}

}

export const getEvents = async (req,res)=>{

try{

const events = await Event.find().sort({createdAt:-1})

res.json(events)

}catch(err){

res.status(500).json(err)

}

}

export const addGalleryImage = async (req,res)=>{

try{

const event = await Event.findById(req.params.id)

event.gallery.push(req.body.image)

await event.save()

res.json(event)

}catch(err){

res.status(500).json(err)

}

}