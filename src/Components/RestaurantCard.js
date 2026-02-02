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

export default RestaurantCard;