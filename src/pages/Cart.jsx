import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Cart() {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeItem,
  } = useContext(CartContext);

  const navigate = useNavigate();

  const total = cart.reduce(
    (acc, item) =>
      acc + item.price * item.quantity,
    0
  );

  return (
    <div className="container">
      <h1 className="page-title">
        Your Cart
      </h1>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h2>🛒 Cart is Empty</h2>
          <p>
            Add some delicious food
            from the menu.
          </p>
        </div>
      ) : (
        <>
          {cart.map((item) => (
            <div
              className="cart-item"
              key={item.id}
            >
              <img
                src={item.image}
                alt={item.name}
              />

              <div className="cart-info">
                <h3>{item.name}</h3>

                <p>
                  ₹{item.price}
                </p>
              </div>

              <div className="qty-box">
                <button
                  onClick={() =>
                    decreaseQty(item.id)
                  }
                >
                  -
                </button>

                <span>
                  {item.quantity}
                </span>

                <button
                  onClick={() =>
                    increaseQty(item.id)
                  }
                >
                  +
                </button>
              </div>

              <button
                className="remove-btn"
                onClick={() =>
                  removeItem(item.id)
                }
              >
                Remove
              </button>
            </div>
          ))}

          <div className="cart-summary">
            <h2>
              Total : ₹{total}
            </h2>

            <button
              className="checkout-btn"
              onClick={() =>
                navigate("/checkout")
              }
            >
              Proceed To Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;