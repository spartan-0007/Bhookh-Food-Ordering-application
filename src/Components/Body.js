import { useState, useEffect } from "react";
import RestaurantCard from "./RestaurantCard";
import Shimmer from "./Shimmer";
import restaurants from "../utils/mockData";

const Body = () => {
  const [list, setList] = useState([]);
  const [allRestaurants, setAllRestaurants] = useState([]);

  useEffect(() => {
    // simulate loading delay
    setTimeout(() => {
      setList(restaurants);
      setAllRestaurants(restaurants);
    }, 1200);
  }, []);

  if (list.length === 0) return <Shimmer />;

  return (
    <div className="body">
      <div className="filter">
        <button
          className="filter-btn"
          onClick={() => {
            const filtered = allRestaurants.filter((res) => res.rating > 4);
            setList(filtered);
          }}
        >
          Top Rated Restaurants
        </button>

        <button
          className="filter-btn"
          onClick={() => setList(allRestaurants)}
          style={{ marginLeft: "10px" }}
        >
          Show All
        </button>
      </div>

      <div className="restaurant-container">
        {list.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurantInfo={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;
