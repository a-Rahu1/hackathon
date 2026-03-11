import { BrowserRouter, Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Admin from "./pages/Admin"
import GalleryPage from "./pages/GalleryPage"
import AdminLogin from "./pages/AdminLogin"

import "./App.css"

function App() {

return (

<BrowserRouter>

<Navbar />

<Routes>

<Route path="/" element={<Home />} />

<Route path="/admin" element={<Admin />} />

<Route path="/admin-login" element={<AdminLogin/>}/>

<Route path="/gallery" element={<GalleryPage />} />

</Routes>

</BrowserRouter>

)

}

export default App