import { Link } from "react-router-dom"

function Navbar() {

return (

<nav className="navbar navbar-expand-lg navbar-dark bg-primary">

<div className="container-fluid">

<a className="navbar-brand fw-bold">CCET Events</a>

<button
className="navbar-toggler"
type="button"
data-bs-toggle="collapse"
data-bs-target="#navMenu"
>

<span className="navbar-toggler-icon"></span>

</button>

<div className="collapse navbar-collapse" id="navMenu">

<ul className="navbar-nav ms-auto">

<li className="nav-item">
<Link className="nav-link" to="/">Home</Link>
</li>

<li className="nav-item">
<Link className="nav-link" to="/gallery">Gallery</Link>
</li>

<li className="nav-item">
<Link className="nav-link" to="/admin">Admin</Link>
</li>

</ul>

</div>

</div>

</nav>

)

}

export default Navbar