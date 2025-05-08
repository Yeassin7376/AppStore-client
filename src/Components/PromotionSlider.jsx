import React, { use } from "react";
// Import css files
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

const promoAppPromise = fetch("/PromotionApps.json").then((res) => res.json());

const PromotionSlider = () => {
  const apps = use(promoAppPromise);
  // console.log(apps);

  let settings = {
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true
  };

  return (
    <div>
      <div className="p-2 md:p-5 border border-gray-400 rounded-2xl ">
        <Slider {...settings}>
        {apps.map((app) => {
          return (
            <div key={app.id}>
              <div className='relative '>
                <img className="rounded-t-2xl w-full md:h-[500px]" src={app.image} alt="" />
                <div className=" bg-blue-100 bottom-4 text-center p-5 rounded-b-2xl">
                  <h2 className="md:text-2xl font-bold">{app.title}</h2>
                  <p className="text-sm md:text-xl text-gray-500 mt-2.5">{app.description}</p>
                </div>
              </div>
            </div>
          );
        })}
        </Slider>
      </div>
    </div>
  );
};

export default PromotionSlider;
