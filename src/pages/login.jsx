import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Login() {
  return (
    <>
      <Navbar />

      <main className="page">
        <h1>Login</h1>

        <div className="card" style={{ margin: "0 auto" }}>
          <input
            type="email"
            placeholder="Enter Email"
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "10px"
            }}
          />

          <input
            type="password"
            placeholder="Enter Password"
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "10px"
            }}
          />

          <button className="hero-btn">
            Login
          </button>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Login;