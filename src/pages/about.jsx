import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
  return (
    <>
      <Navbar />

      <main className="page">
        <h1>About EcoConnect</h1>

        <p>
          EcoConnect is a community-based ecotourism platform that helps
          travelers discover sustainable homestays, local guides, and cultural
          experiences while supporting rural communities.
        </p>
      </main>

      <Footer />
    </>
  );
}

export default About;