import "./HeaderStyle.css";
import mahi from "../../assets/images/photo.png";
import AnimatedButton from "../Buttons/Button";

function Header() {
    
    return (
        <header className="top-header">
            <nav className="navbar">
                <div className="left-header headerChild">
                    <div className="photo">
                        <img src={mahi} alt="upload" />
                    </div>
                    <div className="portfolio-title"><b>Portfolio</b></div>
                </div>
                <div className="right-header headerChild">
                   <div className="btn-container">
                    {/* <AnimatedButton label="Home" />
                    <AnimatedButton label="About" />
                    <AnimatedButton label="Contact" />
                    <AnimatedButton label="Service" />
                    <AnimatedButton label="project" /> */}
                   </div>
                </div>
            </nav>
        </header>
    )
}
export default Header;