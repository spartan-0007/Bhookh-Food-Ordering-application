const Shimmer = () => {
  return (
    <div className="shimmer-container">
      {Array(12)
        .fill("")
        .map((_, index) => (
          <div key={index} className="shimmer-card">
            <div className="shimmer-img shimmer-bg"></div>
            <div className="shimmer-line shimmer-bg"></div>
            <div className="shimmer-line short shimmer-bg"></div>
          </div>
        ))}
    </div>
  );
};

export default Shimmer;
