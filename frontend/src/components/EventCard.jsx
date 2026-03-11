function EventCard({event}) {

return (

<div className="col-md-6 col-lg-4 mb-4">

<div className="card h-100 shadow-sm">

<img
src={event.poster || "https://via.placeholder.com/400x250"}
alt={event.title}
className="card-img-top"
style={{
height:"200px",
objectFit:"cover"
}}
onError={(e)=>{
e.target.src="https://via.placeholder.com/400x250"
}}
/>

<div className="card-body">

<h5 className="card-title">{event.title}</h5>

<p className="card-text">
{event.description}
</p>

<p className="mb-1">
<b>Club:</b> {event.club}
</p>

<p className="mb-1">
<b>Date:</b> {event.date}
</p>

<p className="mb-2">
<b>Venue:</b> {event.venue}
</p>

<a
href={event.registrationLink}
target="_blank"
className="btn btn-primary w-100"
>

Register

</a>

</div>

</div>

</div>

)

}

export default EventCard