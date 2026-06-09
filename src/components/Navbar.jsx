import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { cart } =
    useContext(CartContext);

  const cartCount = cart.reduce(
    (acc, item) =>
      acc + item.quantity,
    0
  );

  const loggedIn =
    localStorage.getItem(
      "loggedIn"
    );

  const logout = () => {
    localStorage.removeItem(
      "loggedIn"
    );

    window.location.reload();
  };

  return (
    <nav className="navbar">

      <h2>FoodExpress</h2>

      <div className="nav-links">

        <Link to="/">
          Home
        </Link>

        <Link to="/menu">
          Menu
        </Link>

        <Link to="/restaurants">
          Restaurants
        </Link>

        <Link to="/cart">
          Cart ({cartCount})
        </Link>

        {!loggedIn ? (
          <>
            <Link to="/login">
              Login
            </Link>

            <Link to="/signup">
              Signup
            </Link>
          </>
        ) : (
          <button
            onClick={logout}
            className="logout-btn"
          >
            Logout
          </button>
        )}

      </div>

    </nav>
  );
}

export default Navbar;