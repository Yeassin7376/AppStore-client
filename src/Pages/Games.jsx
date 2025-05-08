import React, { useEffect } from "react";
import { useLoaderData } from "react-router";
import AppCard from "../Components/AppCard";

const Games = () => {
  const data = useLoaderData();
  console.log(data);

  const gamingApps = data.filter(
    (app) => app.category.toLowerCase() == "Gaming".toLocaleLowerCase()
  );

  useEffect(()=>{
      document.title = "App Store | games"
    })

  return (
    <div>
      {/* Gaming Apps section */}
      <div className="my-12 p-4 md:p-6 border-2 border-gray-300 rounded-3xl">
        <h2 className="mb-8 text-4xl font-bold">Gaming Apps</h2>
        <hr className="mb-8 border-t border-gray-300" />
        <div className="cardContainer grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
          {gamingApps.map((singleApp) => (
            <AppCard key={singleApp.id} singleApp={singleApp}></AppCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Games;
