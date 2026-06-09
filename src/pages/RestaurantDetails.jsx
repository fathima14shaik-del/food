import { useParams } from "react-router-dom";

function RestaurantDetails() {

  const { id } =
    useParams();

  return (
    <div className="container">

      <h1>
        Restaurant #{id}
      </h1>

      <img
        src="https://images.unsplash.com/photo-1552566626"
        alt=""
        className="details-img"
      />

      <h3>
        Popular Dishes
      </h3>

      <ul>
        <li>
          Chicken Biryani
        </li>

        <li>
          Pizza
        </li>

        <li>
          Burger
        </li>

        <li>
          Pasta
        </li>
      </ul>

    </div>
  );
}

export default RestaurantDetails;