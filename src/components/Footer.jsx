import logo2 from "../assets/logo2.png";
import face from "../assets/facebook2.png";
import instagram from "../assets/insta2.png";

const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-top">
        <div>
          <h2>Get access</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            <br />Praesentium nam reprehenderit facere culpa nesciunt nostrum dicta eum
            <br />iusto velitsed impedit molestias voluptatum harum ullam doloremque autem,
            <br />recusandae iste unde!
          </p>
        </div>

        <div className="signup-form">
          <input type="text" placeholder="Name" />
          <input type="email" placeholder="Email" />
          <button>Sign up</button>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-logo">
          <img src={logo2} alt="Logo" />
          <h2>logo</h2>
        </div>
        <div className="footer-icons">
          <img src={face} alt="Facebook" />
          <img src={instagram} alt="Instagram" />
        </div>
      </div>
    </div>
  );
};

export default Footer;