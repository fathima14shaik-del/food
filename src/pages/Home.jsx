import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="hero">

      <div className="hero-content">

        <h1>
          Delicious Food
          Delivered Fast
        </h1>

        <p>
          Order from your
          favorite restaurants
          anytime.
        </p>

        <Link to="/menu">

          <button>
            Explore Menu
          </button>

        </Link>

      </div>

      <img
        className="hero-image"
        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
        alt="food"
      />

    </div>
  );
}

export default Home;