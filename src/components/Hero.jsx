import heroImage from "../assets/hero2.png";

const Hero = () => {
  return (
    <div className="hero">
      <img src={heroImage} alt="Hero" />

      <div className="hero-content">
        <h1>Introduce your product</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia minima dolorem excepturi architecto quo cupiditate quidem laboriosam iure ratione quibusdam ab beatae corporis natus officiis assumenda delectus nesciunt, et aut.</p>
         <h3>Sign Up</h3>
        <input type="text" placeholder="Name" />
        <input type="email" placeholder="Email" />
        <div className="btn">
            <button>Sign up</button>
        </div>
      </div>
    </div>
  );
};

export default Hero;