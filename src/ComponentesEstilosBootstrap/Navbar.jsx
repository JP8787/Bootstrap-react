import { Link } from "react-router-dom"
import { House, Images, CreditCard, Layers,  } from "react-bootstrap-icons"
import "./Navbar.css"

function Meu() {
    return (
        <div className="sidebar-container">
            <div className="sidebar">
                <div className="sidebar-header">
                    <h2>Menu</h2>
                </div>

                <nav className="sidebar-nav">
                    <Link to="/inicio" className="nav-item"><House size={50} /></Link>
                    <Link to="/inicio-rb" className="nav-item"><Images size={50} /></Link>
                    <Link to="/card" className="nav-item"><Layers size={50} /></Link>
                    <Link to="/card-rb" className="nav-item"><CreditCard size={50} /></Link>
                </nav>
            </div>
        </div>
    )
}

export default Meu
