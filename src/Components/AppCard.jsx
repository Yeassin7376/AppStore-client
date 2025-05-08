import React from "react";
import { FaDownload } from "react-icons/fa";
import { FaStarHalfStroke } from "react-icons/fa6";
import { Link } from "react-router";

const AppCard = ({ singleApp }) => {
  return (
    <Link to={`/appDetails/${singleApp.id}`}>
      <div className="w-full p-3 md:p-5 rounded-md shadow-md bg-base-100 hover:bg-blue-50 ">
        <img
          src={singleApp.thumbnail}
          alt=""
          className="object-cover object-center w-full rounded-md h-64 bg-gray-500"
        />
        <div className="mt-5 mb-2">
          <h2 className="text-2xl font-semibold tracking-wide">
            {singleApp.name}
          </h2>
          <span className=" flex items-center gap-5 text-xl mt-4 font-medium tracking-widest uppercase text-violet-400">
            {singleApp.rating} <FaStarHalfStroke color="gold" />
          </span>
        </div>
        <div className="flex gap-5 items-center">
          <h2 className="text-xl font-bold">{singleApp.downloads}</h2> <FaDownload size={20}></FaDownload>
        </div>
      </div>
    </Link>
  );
};

export default AppCard;
