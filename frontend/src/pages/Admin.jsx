import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import EventForm from "../components/EventForm"

function Admin(){

const navigate = useNavigate()

useEffect(()=>{

const token = localStorage.getItem("token")

if(!token){
navigate("/admin-login")
}

},[])

return(

<div className="container mt-5">

<h2 className="text-center mb-4">
Admin Dashboard
</h2>

<EventForm/>

</div>

)

}

export default Admin