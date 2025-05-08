import React, { useContext, useEffect } from "react";
import { AuthContext } from "../Provider/Authprovider";

const Profile = () => {
  const { user, setUser, updateUser } = useContext(AuthContext);

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photo = e.target.photoUrl.value;
    console.log(name, photo);
    updateUser({displayName:name, photoURL:photo})
        .then(() => {
            setUser({...user,displayName:name, photoURL:photo })
        }).catch((err) => {
            console.log(err);
            
        });
 console.log(user)
  };

  useEffect(()=>{
    document.title = "App Store | Profile"
  })

  return (
    <div className="flex justify-center flex-col items-center">
      <div className="p-3 md:p-10 border-2 border-gray-500 rounded-2xl mx-auto my-8 md:my-12 flex flex-col justify-center items-center gap-6 md:gap-8 bg-blue-50">
        <img
          className="w-32 md:w-48 rounded-full p-1 bg-amber-300"
          src={user.photoURL}
          alt=""
        />

        <h1 className="text-xl md:text-3xl font-bold">
          Username : {user.displayName}
        </h1>
        <h1 className="text-xl md:text-3xl font-bold mb-5 md:mb-8">
          Email : {user.email}
        </h1>
      </div>

      <div className="p-3 md:p-5 w-[400px] mx-auto">
        <form onSubmit={handleUpdateProfile}>
          <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <h2 className="text-center text-2xl font-bold mt-8">Update Your Profile</h2>
            <div className="card-body">
              <fieldset className="fieldset">
                <label className="label">Name</label>
                <input type="text" name="name" className="input" placeholder="Your Name" />
                <label className="label">Photo URL</label>
                <input
                  type="url"
                  name="photoUrl"
                  className="input"
                  placeholder="Photo URL"
                />
                
                <button className="btn btn-neutral mt-4">Save Change</button>
              </fieldset>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Profile;
