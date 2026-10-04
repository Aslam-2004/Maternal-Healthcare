import { Link } from "react-router-dom";

function Home() {
  return (
    <div>

      <nav className="navbar">
        <h2>Maternal Care</h2>

        <div>
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      </nav>

      <main className="hero">

        <div>

          <p className="small-title">
            ANTENATAL & POSTNATAL CARE
          </p>

          <h1>
            Smart Maternal Healthcare Management
          </h1>

          <p>
            An integrated platform for managing antenatal
            and postnatal healthcare records, appointments
            and follow-up information.
          </p>

          <div className="buttons">

            <Link to="/login" className="btn">
              Patient Login
            </Link>

            <Link to="/login" className="btn secondary">
              Healthcare Staff Login
            </Link>

          </div>

        </div>

      </main>

      <section className="features">

        <div>
          <h3>Antenatal Care</h3>
          <p>Manage pregnancy visit information.</p>
        </div>

        <div>
          <h3>Postnatal Care</h3>
          <p>Manage follow-up information.</p>
        </div>

        <div>
          <h3>Appointments</h3>
          <p>Manage healthcare appointments.</p>
        </div>

        <div>
          <h3>Patient Records</h3>
          <p>Maintain organized patient records.</p>
        </div>

      </section>

      <footer>
        <p>
          Educational healthcare-management project.
        </p>
      </footer>

    </div>
  );
}

export default Home;