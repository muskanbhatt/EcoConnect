import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Card from "../components/Card";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <div className="card-container">
        <Card
          title="Homestays"
          text="Book eco-friendly stays."
        />

        <Card
          title="Experiences"
          text="Nature walks and village tours."
        />
      </div>

      <Footer />
    </>
  );
}

export default Home;