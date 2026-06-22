import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Dashboard() {
  return (
    <>
      <Navbar />

      <main className="page">
        <h1>Dashboard</h1>

        <p>
          Manage your bookings, view experiences, and track your travel plans.
        </p>

        <div className="card-container">
          <div className="card">
            <h3>My Bookings</h3>
            <p>View all your homestay bookings.</p>
          </div>

          <div className="card">
            <h3>My Experiences</h3>
            <p>Manage your booked activities.</p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Dashboard;