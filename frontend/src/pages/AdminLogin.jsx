import {useState} from "react"
import axios from "axios"
import {useNavigate} from "react-router-dom"

function AdminLogin(){

const [email,setEmail] = useState("")
const [password,setPassword] = useState("")
const navigate = useNavigate()

const login = async(e)=>{

e.preventDefault()

try{

const res = await axios.post(
"http://localhost:5000/api/admin/login",
{email,password}
)

localStorage.setItem("token",res.data.token)

navigate("/admin")

}catch(err){
alert("Invalid login")
}

}

return(

<div className="container mt-5">

<h2 className="text-center mb-4">
Admin Login
</h2>

<form onSubmit={login} className="col-md-4 mx-auto">

<input
type="email"
placeholder="Email"
className="form-control mb-3"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
className="form-control mb-3"
onChange={(e)=>setPassword(e.target.value)}
/>

<button className="btn btn-primary w-100">
Login
</button>

</form>

</div>

)

}

export default AdminLogin