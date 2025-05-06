import React, { createContext } from 'react';

export const AuthContext = createContext()

const Authprovider = ({children}) => {

    const AuthValues = {
        user:"yeassin",
        email:"djfnkjnd"
    }

    return <AuthContext value={AuthValues}>{children}</AuthContext>;
};

export default Authprovider;