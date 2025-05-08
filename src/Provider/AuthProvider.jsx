import React, { createContext, useEffect, useState } from 'react';
import { createUserWithEmailAndPassword, getAuth, GoogleAuthProvider, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
import app from '../firebase/firebase.config';

export const AuthContext = createContext()

const auth = getAuth(app);
const Authprovider = ({children}) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true)

    const provider = new GoogleAuthProvider()

    const createUser = (email, password) => {
        setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password)
    }

    const googleLogin = () =>{
        return signInWithPopup(auth, provider)
    }

    const loginUser = (email, password) =>{
        setLoading(true)
        return signInWithEmailAndPassword(auth, email, password)
    }

    const updateUser = (updatedUserData) =>{
        return updateProfile(auth.currentUser, updatedUserData)
    }

    const userLogOut = () =>{
        setLoading(true)
        return signOut(auth)
    }

    const forgetPassword = (email) =>{
        return sendPasswordResetEmail (auth, email)
    }

    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth, (currentUser)=>{
            setUser(currentUser)
            setLoading(false)
        })

        return () => {
            unsubscribe();
        }
    }, [])

    const AuthValues = {
        user,
        setUser,
        createUser,
        googleLogin,
        loginUser,
        updateUser,
        userLogOut,
        forgetPassword,
        loading
    }

    return <AuthContext value={AuthValues}>{children}</AuthContext>;
};

export default Authprovider;