import { useEffect, useState } from "react"
import axios from "axios"
import EventCard from "../components/EventCard"

function Home(){

const [events,setEvents] = useState([])

useEffect(()=>{

const fetchEvents = async ()=>{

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

<div className="container mt-5">

<h2 className="text-center mb-4">
Campus Events
</h2>

<div className="row">

{events.length === 0 ? (

<p className="text-center">No events available</p>

) : (

events.map(event => (

<EventCard key={event._id} event={event} />

))

)}

</div>

</div>

)

}

export default Home