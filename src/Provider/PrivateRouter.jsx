import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router';
import { AuthContext } from './Authprovider';
import Loading from '../Components/Loading/Loading';

const PrivateRouter = ({children}) => {

    const {user, loading} = useContext(AuthContext);
    const location = useLocation()
    console.log(location);
    

    if (loading) {
        return <Loading></Loading>
    }
    
    if (user) {
        return children
    }

    return <Navigate state={location.pathname} to='/login'></Navigate>;
};

export default PrivateRouter;