import React, { useState } from "react";

const RatingInput = ({ratings, setRatings}) => {
  

  const handleChange = (e) => {
    setRatings(parseInt(e.target.value));
  };

  return (
    <div className="rating ">
      {[1, 2, 3, 4, 5].map((star) => (
        <input
          key={star}
          type="radio"
          name="rating-1"
          className="mask mask-star bg-yellow-400"
          aria-label={`${star} star`}
          value={star}
          checked={ratings === star}
          onChange={handleChange}
        />
      ))}
    </div>
  );
};

export default RatingInput;
