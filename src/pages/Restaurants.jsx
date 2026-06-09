import RestaurantCard from "../components/RestaurantCard";

function Restaurants() {
  const restaurants = [
    {
      id: 1,
      name: "Biryani House",
      rating: 4.8,
      deliveryTime: "25 mins",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQI420TQmRN1Kn8Hsmn5vhU76Id8giBkZSDzA&s"
    },

    {
      id: 2,
      name: "Pizza Corner",
      rating: 4.7,
      deliveryTime: "30 mins",
      image:
        "https://tb-static.uber.com/prod/image-proc/processed_images/5a098eb3440a39663a97d7e10bc7b596/1c3598e47c3a925b92664360b3dcd645.jpeg"
    },

    {
      id: 3,
      name: "Burger Hub",
      rating: 4.6,
      deliveryTime: "20 mins",
      image:
        "https://tb-static.uber.com/prod/image-proc/processed_images/0ab4602532088270ae3c18ae29ecf753/67b1ce06a25a64dc4a71581bb39c36c6.jpeg"
    },

    {
      id: 4,
      name: "South Indian Delight",
      rating: 4.9,
      deliveryTime: "20 mins",
      image:
        "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800"
    }
  ];

  return (
    <div className="container">
      <h1>Restaurants</h1>

      <div className="grid">
        {restaurants.map((restaurant) => (
          <RestaurantCard
            key={restaurant.id}
            restaurant={restaurant}
          />
        ))}
      </div>
    </div>
  );
}

export default Restaurants;