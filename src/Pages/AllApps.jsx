import React from "react";
import PromotionSlider from "../Components/PromotionSlider";
import { useLoaderData } from "react-router";
import AppCard from "../Components/AppCard";

const AllApps = () => {
  const data = useLoaderData();
  console.log(data);

  const productiveApps = data.filter(app => app.category.toLowerCase() == 'productivity')

console.log(productiveApps);




  return (
    <div>
      <div className="mt-10">
        <PromotionSlider></PromotionSlider>
      </div>
      <div className="my-12">
        <h2 className="my-6 text-4xl font-bold">Productivity Apps</h2>
        <div className="cardContainer grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
            {
            productiveApps.map(singleApp => <AppCard key={singleApp.id} singleApp={singleApp}></AppCard>)
        } 
        </div>
        
      </div>
    </div>
  );
};

export default AllApps;
