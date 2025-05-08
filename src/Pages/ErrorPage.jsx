import React, { useEffect } from 'react';
import { Link } from 'react-router';

const ErrorPage = () => {

    useEffect(()=>{
        document.title = "App Store | Error:404"
      })

    return (
        <div className='max-w-screen min-h-screen flex justify-center items-center gap-5 flex-col'>
            <h1 className='text-2xl md:text-9xl font-bold text-gray-200'>Error</h1>
            <p className='text-xl text-red-400'>Sorry, page not found</p>
            <Link to='/' className='btn'>Go Back</Link>
        </div>
    );
};

export default ErrorPage;