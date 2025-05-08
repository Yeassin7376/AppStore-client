import React from "react";
import PromotionSlider from "../Components/PromotionSlider";
import { useLoaderData } from "react-router";
import AppCard from "../Components/AppCard";

const AllApps = () => {
  const data = useLoaderData();
  // console.log(data);

  const topRatedApps = [...data]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3); // top 3 rated

  const productiveApps = data.filter(
    (app) => app.category.toLowerCase() == "productivity"
  );

  const educationalApps = data.filter(
    (app) => app.category.toLowerCase() == ("Education").toLocaleLowerCase()
  );
  const healthcareApps = data.filter(
    (app) => app.category.toLowerCase() == ("Health").toLocaleLowerCase()
  );

  const gamingApps = data.filter(
    (app) => app.category.toLowerCase() == ("Gaming").toLocaleLowerCase()
  );

  // console.log(productiveApps);

  return (
    <div>
      {/* Slider */}
      <div className="mt-10">
        <PromotionSlider></PromotionSlider>
      </div>

      {/* Trending Apps section */}
      <div className="my-12 p-4 md:p-6 border-2 border-gray-300 rounded-3xl">
        <h2 className="mb-8 text-4xl font-bold">Trending Apps</h2>
        <hr className="mb-8 border-t border-gray-300"/>
        <div className="cardContainer grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
          {topRatedApps.map((singleApp) => (
            <AppCard key={singleApp.id} singleApp={singleApp}></AppCard>
          ))}
        </div>
      </div>
      {/* productivity Apps section */}
      <div className="my-12 p-4 md:p-6 border-2 border-gray-300 rounded-3xl">
        <h2 className="mb-8 text-4xl font-bold">Productivity Apps</h2>
        <hr className="mb-8 border-t border-gray-300"/>
        <div className="cardContainer grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
          {productiveApps.map((singleApp) => (
            <AppCard key={singleApp.id} singleApp={singleApp}></AppCard>
          ))}
        </div>
      </div>
      {/* Educational Apps section */}
      <div className="my-12 p-4 md:p-6 border-2 border-gray-300 rounded-3xl">
        <h2 className="mb-8 text-4xl font-bold">Educational Apps</h2>
        <hr className="mb-8 border-t border-gray-300"/>
        <div className="cardContainer grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
          {educationalApps.map((singleApp) => (
            <AppCard key={singleApp.id} singleApp={singleApp}></AppCard>
          ))}
        </div>
      </div>
      {/* Healthcare Apps section */}
      <div className="my-12 p-4 md:p-6 border-2 border-gray-300 rounded-3xl">
        <h2 className="mb-8 text-4xl font-bold">Healthcare Apps</h2>
        <hr className="mb-8 border-t border-gray-300"/>
        <div className="cardContainer grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
          {healthcareApps.map((singleApp) => (
            <AppCard key={singleApp.id} singleApp={singleApp}></AppCard>
          ))}
        </div>
      </div>
      {/* Gaming Apps section */}
      <div className="my-12 p-4 md:p-6 border-2 border-gray-300 rounded-3xl">
        <h2 className="mb-8 text-4xl font-bold">Gaming Apps</h2>
        <hr className="mb-8 border-t border-gray-300"/>
        <div className="cardContainer grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
          {gamingApps.map((singleApp) => (
            <AppCard key={singleApp.id} singleApp={singleApp}></AppCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllApps;
