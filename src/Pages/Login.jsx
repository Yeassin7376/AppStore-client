import React, { useContext, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/Authprovider';
import toast from 'react-hot-toast';
import swal from 'sweetalert';

const Login = () => {
  const [error, setError] = useState('');

  const {loginUser, googleLogin, forgetPassword} = useContext(AuthContext)
  const navigate = useNavigate();
  const location = useLocation();
  console.log(location);
  const emailRef = useRef()
  // console.log(emailRef)
  
    // login with email and password
    const handleLogin = e =>{
        e.preventDefault()
        const from = e.target;
        const email = from.email.value;
        const password = from.password.value;

        loginUser(email, password)
          .then((result) => {
            // console.log(result.user)
            toast.success('User login Successful')
            navigate(`${location.state ? location.state : '/'}`)
            
          }).catch((error) => {
            console.log(error);
            setError(error.message)
            toast.error(error.code)
            
          });
    }

    // login with google
    const handleGoogleLogin = () =>{
      googleLogin()
        .then((result) => {
          toast.success('user logged in')
          navigate(`${location.state ? location.state : '/'}`)
        }).catch((err) => {
          toast.error(err.code)
        });
    }

    // forget password
    const handleForgot = () =>{;
      
      forgetPassword(emailRef.current.value)
       .then(() => {
        swal(" Password reset email sent!", " Please check your email", "success");
       }).catch((err) => {
        toast.error(err.code)
       });
    }

    useEffect(()=>{
        document.title = "App Store | login"
      })

    return (
        <div className="flex justify-center min-h-screen items-center">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
        <h2 className="text-2xl font-bold text-center mt-1">Login your account</h2>
        <form onSubmit={handleLogin} className="card-body">
          <fieldset className="fieldset">

            {/* email */}
            <label className="label">Email</label>
            <input type="email" name="email" ref={emailRef} className="input" placeholder="Email" required/>

            {/* password */}
            <label className="label">Password</label>
            <input type="password" name="password" className="input" placeholder="Password" required/>
            <div onClick={handleForgot}>
              <a className="link link-hover mb-3">Forgot password?</a>
            </div>
            {error && <p className="text-red-500">{error}</p>}
            <button type="submit" className="btn btn-neutral mt-3">Login</button>
            <p className="font-semibold text-center mt-5">Don't Have An Account ? <Link state={location.state} to='/register' className="text-secondary">Register</Link></p>
          </fieldset>
          
        </form>
        {/* Google */}
          <button onClick={handleGoogleLogin} className="btn bg-white text-black border-[#e5e5e5] mb-5 w-11/12 mx-auto hover:bg-amber-100">
            <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
            Login with Google
          </button>

      </div>
    </div>
    );
};

export default Login;