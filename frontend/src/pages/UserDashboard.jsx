import React from 'react'
import { useState, useEffect } from "react";
import { useNavigate, useLoaderData } from 'react-router-dom';
import Cookies from "universal-cookie";

export default function UserDashboard() {
    const username = localStorage.getItem("username")
    const [isLoggedIn, setIsLoggedIn] = useState(useLoaderData())
    const navigate = useNavigate()

    useEffect(() => {
        if (!isLoggedIn) {
          navigate("/")
        }
      }, [isLoggedIn, navigate])
    
      function logout() {
        const cookies = new Cookies();
        cookies.remove("authToken");
    
        localStorage.removeItem("username");
    
        setIsLoggedIn(false)
      }
    

    return (
        <>
            <div>UserDashboard, {username}</div>
            <button onClick={logout}>Log Out</button>
        </>
        
    )
}
