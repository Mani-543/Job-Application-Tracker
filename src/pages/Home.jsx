import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <h1>Job Application Tracker</h1>

      <p>
        Organize and track all your job applications in one
        place.
      </p>

      <div className="buttons">
        <Link to="/">
          <button>Login</button>
        </Link>

        <Link to="/register">
          <button>Register</button>
        </Link>
      </div>
    </div>
  );
}

export default Home;