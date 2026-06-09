import { useNavigate } from "react-router-dom";

function Checkout() {
  const navigate = useNavigate();

  const placeOrder = () => {
    localStorage.removeItem("cart");

    alert(
      "Order Placed Successfully"
    );

    navigate("/success");
  };

  return (
    <div className="container">

      <h1>Checkout</h1>

      <div className="checkout-box">

        <h3>
          Payment Method
        </h3>

        <p>
          Cash On Delivery
        </p>

        <button
          className="checkout-btn"
          onClick={placeOrder}
        >
          Place Order
        </button>

      </div>

    </div>
  );
}

export default Checkout;