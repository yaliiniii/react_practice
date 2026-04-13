import logo from "../assets/logo.png";
import insta from "../assets/insta1.png";
import facebook from "../assets/facebook1.png";

const Navbar = () => {
  return (
    <div className="navbar">
      <div className="logo">
        <img src={logo} alt="Logo" />
        <h2>LOGO</h2>
      </div>
      <div className="social-icons">
        <img src={facebook} alt="Facebook" />
        <img src={insta} alt="Instagram" />
      </div>
    </div>
  );
};

export default Navbar;