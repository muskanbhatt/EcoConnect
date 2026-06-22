import heroo from "../assets/heroo.png";

function Hero() {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: `url(${heroo})`,
      }}
    >
      <h1>Discover Sustainable Travel Experiences</h1>

      <p>
        Connect with local guides, eco-friendly homestays, and authentic
        village experiences across India.
      </p>

      <button className="hero-btn">
        Explore Now
      </button>
    </section>
  );
}

export default Hero;