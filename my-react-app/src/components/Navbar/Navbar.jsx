import { useState } from "react"
import "./Navbar.css"

function Navbar()
{
const [isOpen, setIsOpen] = useState(false)

return(
<nav className="navbar">
<div className="nav-container">

<div className="logo">iwi </div>

     <ul className={`nav-links ${isOpen ? "open" : ""}`}>
          <li><a href="#home">Home</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
<button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
  ☰
</button>
</div>

</nav>

)

}
export default Navbar
