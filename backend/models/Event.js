import mongoose from "mongoose"

const eventSchema = new mongoose.Schema({

title:{
type:String,
required:true
},

description:String,

club:String,

date:String,

time:String,

venue:String,

poster:String,

registrationLink:String,

gallery:[String]

},{timestamps:true})

export default mongoose.model("Event",eventSchema)