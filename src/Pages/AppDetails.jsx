import React, { useContext, useEffect, useState } from "react";
import { FaStarHalfStroke } from "react-icons/fa6";
import { useLoaderData, useParams } from "react-router";
import RatingInput from "../Components/RatingInput ";
import { AuthContext } from "../Provider/Authprovider";
import toast from "react-hot-toast";
import swal from 'sweetalert';

const AppDetails = () => {
  const data = useLoaderData();
  const {user} = useContext(AuthContext)

  const [ratings, setRatings] = useState(0);
  const [comment, setComment] = useState("");
  const [install, setInstall] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false)
  

  const { id } = useParams();

  const theApp = data.find((app) => app.id == id);

  const [newReviewList, setNewReviewList] = useState(theApp.reviews || [])
  console.log(newReviewList)


  const {
    name,
    developer,
    thumbnail,
    banner,
    downloads,
    category,
    rating,
    description,
    features,
  } = theApp;

  useEffect(()=>{
      document.title = `App Store | ${name}` 
    })

  return (
    <div>
      <div className="card bg-base-100 mt-12 mb-10 shadow-sm md:w-10/12 mx-auto">
        <figure>
          <img className="w-full" src={banner} alt="Shoes" />
        </figure>
        <div className="p-3 md:p-5 bg-amber-100">
          <div className="flex flex-col md:flex-row gap-3 md:items-center">
            <div className="flex items-center gap-5 justify-start">
              <img className="w-16 md:w-32 " src={thumbnail} alt="" />
              <div className="md:hidden">
                <h2 className="card-title md:text-4xl font-bold">{name}</h2>
                <p className="text-[10px] md:text-sm text-green-400">
                  Dev. {developer}
                </p>
              </div>
            </div>

            <div className="space-y-1">
              <h2 className="card-title md:text-4xl font-bold hidden md:block">
                {name}
              </h2>
              <p className="text-[10px] md:text-sm text-green-400 hidden md:block">
                Dev. {developer}
              </p>

              <div className="flex items-center gap-5">
                <p className="flex items-center gap-1 text-sm md:text-xl font-semibold">
                  {rating} <FaStarHalfStroke color="gold" size={20} />
                </p>
                <div className="border-l border-gray-300 h-7"></div>
                <p className="flex flex-col items-center text-sm font-semibold text-gray-500">
                  {downloads} <span>Downloads</span>
                </p>
                <div className="border-l border-gray-300 h-7"></div>
                <p className="text-[12px] md:text-sm text-green-500">
                  {category}
                </p>
              </div>
            </div>
          </div>
          <p className="my-4 text-gray-600 font-semibold text-sm md:text-[16px]">
            {description}
          </p>
          <div className="card-actions justify-end">
            <button
              onClick={()=>{
                setInstall(!install)
                setIsInstalled(true)
              }}
              className="btn btn-primary">{install ? "Uninstall" : "Install"}</button>
          </div>
        </div>
      </div>

      <div className="my-10 flex flex-col md:flex-row  md:w-10/12 mx-auto gap-5">
        <div className="border-2 flex-1/2 border-amber-100 rounded-2xl p-4 md:p-5 lg:p-7 bg-amber-50">
          <h1 className="text-2xl md:text-3xl font-bold">
            Ratings and reviews
          </h1>
          <hr className="my-4 md:my-5 border-[1px] border-gray-200" />

          <div className="flex justify-end">
            {/* Open the modal using document.getElementById('ID').showModal() method */}
            <button
              className="btn bg-amber-200 justify-end"
              onClick={() => {
                isInstalled ? document.getElementById("my_modal_5").showModal()
                            : toast.error("please install our app first")
              }}
            >
              Review
            </button>
            <dialog
              id="my_modal_5"
              className="modal modal-bottom sm:modal-middle"
            >
              <div className="modal-box bg-blue-400">
                <h3 className="font-bold text-xl">Your rating</h3>
                <RatingInput
                  setRatings={setRatings}
                  ratings={ratings}
                ></RatingInput>
                {/* <p className="py-4">
                  Press ESC key or click the button below to close {ratings}
                </p> */}
                <textarea
                  className="border border-gray-600 w-full h-30 my-5"
                  name="comment"
                  placeholder="Write your comment here...."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                ></textarea>
                <div className="modal-action">
                  <form method="dialog">
                    {/* if there is a button in form, it will close the modal */}
                    <button
                      onClick={()=>{
                        const newReview = {
                          user: user.email,
                          rating: ratings,
                          comment: comment
                        }
                        setNewReviewList([...newReviewList, newReview])
                        console.log(newReviewList)
                        setRatings(0);
                        setComment('')
                        swal("Review added", "Thanks for your review!", "success");               
                      }}
                      className="btn">Submit Review</button>
                  </form>
                </div>
              </div>
            </dialog>
          </div>

          {newReviewList.map((review, index) => (
            <div key={index} className="bg-gray-100 p-4  rounded-2xl my-5">
              <div className="flex justify-between items-center">
                <h3>@ {review.user}</h3>
                <p className="flex items-center gap-1">
                  {review.rating} <FaStarHalfStroke></FaStarHalfStroke>
                </p>
              </div>
              <hr className="border-[1px] border-gray-300 my-3" />
              <p className="mb-5 mt-4 text-gray-500">{review.comment}</p>
            </div>
          ))}
        </div>

        <div className="border-2 flex-1/2 border-amber-100 rounded-2xl p-4 md:p-5 lg:p-7 bg-amber-50">
          <h1 className="text-2xl md:text-3xl font-bold">Features</h1>
          <hr className="my-4 md:my-6 border-[1px] border-gray-200" />

          {features.map((f, index) => (
            <p key={index} className="text-xl text-gray-400 mb-2.5">
              {f}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AppDetails;
