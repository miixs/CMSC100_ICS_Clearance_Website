import React from 'react'
import { useState, useEffect } from "react";
import { useNavigate, useLoaderData } from 'react-router-dom';
import Cookies from "universal-cookie";
import './navbar.css'
import { AccountCircleOutlined, LogoutOutlined } from '@mui/icons-material'

export default function Navbar() {
    const username = localStorage.getItem("firstName")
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

        localStorage.removeItem("firstName");

        setIsLoggedIn(false)
    }
    return (
        <div className='navbar'>
            <div className='navbar-wrapper'>
                <div className="text-logo">
                    <span>CAS</span>
                </div>
                <div className='items'>
                    <div className='item'>
                        <AccountCircleOutlined className='icon' />
                        <span>{username}</span>
                    </div>
                    <div className='item'>
                        <button onClick={logout}>
                            <div>
                                <LogoutOutlined />
                                <span id>Logout</span>
                            </div>

                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
