import React from "react";
import ReactDOM from "react-dom/client";
import "./Index.css";
import Header from "./Components/Header";
import Body from "./Components/Body";



// RestaurantCard component receives props from Body
const RestaurantCard = (props) => {
  // Destructure the restaurantInfo from props
  const { restaurantInfo } = props;
  
  // Destructure the restaurant details
  const { name, cuisine, rating, time, image } = restaurantInfo;

  return (
    <div className="restaurant-card">
      <img
        className="res-image"
        src={image}
        alt={name}
      />
      <h3>{name}</h3>
      <h4>{cuisine}</h4>
      <h4>⭐ {rating} • {time}</h4>
    </div>
  );
};



const AppLayout = () => {
  return (
    <div className="app">
      <Header />
      <Body />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppLayout />);