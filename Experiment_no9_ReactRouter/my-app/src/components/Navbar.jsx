import { Link } from "react-router-dom"

function Navbar() {
  const navStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    background: "linear-gradient(90deg, #141e30, #243b55)",
    color: "white",
    boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
  }

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    margin: "0 15px",
    fontSize: "18px",
    transition: "0.3s"
  }

  return (
    <nav style={navStyle}>
      <h2>🚀 MyApp</h2>

      <div>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/about" style={linkStyle}>About</Link>
        <Link to="/contact" style={linkStyle}>Contact</Link>
      </div>
    </nav>
  )
}

export default Navbar