function Gallery({ images }) {

return (

<div className="container mt-5">

<h2 className="text-center mb-4">Event Gallery</h2>

<div className="row">

{images && images.length > 0 ? (

images.map((img, index) => (

<div className="col-6 col-md-4 col-lg-3 mb-3" key={index}>

<img
src={img}
alt="event"
className="img-fluid rounded shadow"
/>

</div>

))

) : (

<p className="text-center">No images available</p>

)}

</div>

</div>

)

}

export default Gallery