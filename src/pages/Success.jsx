import { Link } from "react-router-dom";

function Success() {
  return (
    <div className="success-page">

      <h1>
        🎉 Order Placed
      </h1>

      <p>
        Your food is being prepared.
      </p>

      <Link to="/">
        <button className="checkout-btn">
          Back To Home
        </button>
      </Link>

    </div>
  );
}

export default Success;