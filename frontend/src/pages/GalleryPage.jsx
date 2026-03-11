import { useEffect, useState } from "react"
import axios from "axios"

function GalleryPage() {

const [events,setEvents] = useState([])

useEffect(()=>{

const fetchEvents = async()=>{

try{
const res = await axios.get("http://localhost:5000/api/events")
setEvents(res.data)
}catch(err){
console.log(err)
}

}

fetchEvents()

},[])

return(

<div className="container py-5">

<h2 className="text-center mb-5 fw-bold">
Event Gallery
</h2>

<div className="row g-4">

{events.map((event)=>(

<div key={event._id} className="col-12 col-sm-6 col-md-4 col-lg-3">

<div className="card h-100 shadow-sm">

<img
src={event.poster || "https://via.placeholder.com/400x250"}
alt={event.title}
className="card-img-top"
style={{
height:"200px",
objectFit:"cover"
}}
/>

<div className="card-body text-center">

<h6 className="fw-bold">{event.title}</h6>

<p className="text-muted small">
{event.club}
</p>

</div>

</div>

</div>

))}

</div>

</div>

)

}

export default GalleryPage