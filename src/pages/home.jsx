import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Card from "../components/Card";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <section className="card-container">
        <Card
          title="Eco Homestays"
          text="Stay with local families and experience authentic village life."
        />

        <Card
          title="Nature Experiences"
          text="Join nature walks, bird watching, trekking and farming activities."
        />

        <Card
          title="Local Guides"
          text="Explore hidden destinations with experienced local guides."
        />
      </section>

      <Footer />
    </>
  );
}

export default Home;