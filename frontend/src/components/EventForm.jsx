import { useState } from "react"
import axios from "axios"

function EventForm(){

const [formData,setFormData] = useState({
title:"",
description:"",
club:"",
date:"",
venue:"",
poster:"",
registrationLink:""
})

const handleChange = (e)=>{
setFormData({
...formData,
[e.target.name]: e.target.value
})
}

const submitEvent = async (e)=>{
e.preventDefault()

try{

await axios.post("http://localhost:5000/api/events/create",formData)

alert("Event Created Successfully")

setFormData({
title:"",
description:"",
club:"",
date:"",
venue:"",
poster:"",
registrationLink:""
})

}catch(err){
console.log(err)
alert("Error creating event")
}

}

return(

<div className="container mt-5">

<div className="card shadow p-4 mx-auto" style={{maxWidth:"600px"}}>

<h3 className="text-center mb-4">
Create New Event
</h3>

<form onSubmit={submitEvent}>

<input
type="text"
name="title"
placeholder="Event Title"
className="form-control mb-3"
value={formData.title}
onChange={handleChange}
/>

<textarea
name="description"
placeholder="Event Description"
className="form-control mb-3"
value={formData.description}
onChange={handleChange}
/>

<input
type="text"
name="club"
placeholder="Club Name"
className="form-control mb-3"
value={formData.club}
onChange={handleChange}
/>

<input
type="date"
name="date"
className="form-control mb-3"
value={formData.date}
onChange={handleChange}
/>

<input
type="text"
name="venue"
placeholder="Event Venue"
className="form-control mb-3"
value={formData.venue}
onChange={handleChange}
/>

<input
type="text"
name="poster"
placeholder="Poster Image URL"
className="form-control mb-3"
value={formData.poster}
onChange={handleChange}
/>

<input
type="text"
name="registrationLink"
placeholder="Registration Link (Google Form etc.)"
className="form-control mb-3"
value={formData.registrationLink}
onChange={handleChange}
/>

<button
type="submit"
className="btn btn-primary w-100"
>

Create Event

</button>

</form>

</div>

</div>

)

}

export default EventForm