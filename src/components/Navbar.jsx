import { Link } from "react-router-dom"
import "./Navbar.css"

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">Employee Dashboard</div>
        <ul className="navbar-menu">
          <li><Link to="/" className="navbar-link">Dashboard</Link></li>
          <li><Link to="/employees" className="navbar-link">Employees</Link></li>
          <li><Link to="/addemployee" className="navbar-link">Add Employee</Link></li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar