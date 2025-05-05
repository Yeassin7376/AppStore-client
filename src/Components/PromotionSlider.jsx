import React, { useEffect, useState } from "react";
// Import css files
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import Slider from "react-slick";


const PromotionSlider = () => {
  const [promoApps, setPromoApps] = useState([]);

 
    // fetch("/PromotionApps.json")
    //   .then((res) => res.json())
    //   .then((data) => {
    //     setPromoApps(data);
    //   });

  return (
    <div>
      iiii
      {
        promoApps.map((app) =>{
            {app.title}
        })
      }
    </div>
  );
};

export default PromotionSlider;
