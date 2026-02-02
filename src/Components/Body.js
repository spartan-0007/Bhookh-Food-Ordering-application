
import RestaurantCard from "./RestaurantCard";


const Body = () => {
  // Restaurant data array - defined in Body component
  const restaurantData = [
    {
      id: 1,
      name: "Meghana Foods",
      cuisine: "Biryani, South Indian",
      rating: 4.4,
      time: "38 mins",
      image: "https://www.vecteezy.com/photo/54743080-the-perfect-dish-of-chicken-biryani-for-your-culinary-inspiration"
    },
    {
      id: 2,
      name: "KFC",
      cuisine: "Fast Food, Burgers",
      rating: 4.1,
      time: "25 mins",
      image: "https://www.vecteezy.com/photo/26117007-kfc-fried-chicken-fast-food-bucket"
    },
    {
      id: 3,
      name: "Domino's Pizza",
      cuisine: "Pizza, Italian",
      rating: 4.3,
      time: "30 mins",
      image: "https://www.vecteezy.com/photo/8909849-delicious-pizza-with-various-toppings"
    },
    {
      id: 4,
      name: "Chinese Wok",
      cuisine: "Chinese, Asian",
      rating: 4.5,
      time: "40 mins",
      image: "https://www.vecteezy.com/photo/22760207-chinese-food-dishes-with-chopsticks"
    },
    {
      id: 5,
      name: "Burger King",
      cuisine: "Burgers, American",
      rating: 4.0,
      time: "20 mins",
      image: "https://www.vecteezy.com/photo/22712559-juicy-hamburger-with-fries"
    },
    {
      id: 6,
      name: "Natural Ice Cream",
      cuisine: "Desserts, Ice Cream",
      rating: 4.6,
      time: "15 mins",
      image: "https://www.vecteezy.com/photo/18564351-colorful-ice-cream-scoops-in-cones"
    }
  ];

  return (
    <div className="body">
      <div className="search"> Search</div>
      <div className="restaurant-container">
        {/* Dynamically render RestaurantCard components */}
        {restaurantData.map((restaurant) => (
          <RestaurantCard
            key={restaurant.id}
            restaurantInfo={restaurant}  // Passing all data as a single prop object
          />
        ))}
      </div>
    </div>
  );
};

export default Body;