import React from 'react';
import { Outlet } from 'react-router-dom';
import './pages.css'

import Navbar from '../components/navbar/Navbar';
import Sidebar from '../components/appr_sidebar/Sidebar';
import Dashboard from '../components/dashboard/Dashboard';

export default function ApproverDashboard() {

    return (
        <>
            {/* <div>ApproverDashboard, {username}</div> */}
            <div className='home-user'>
                <Sidebar />
                <div className="homeContainer">
                    <Navbar />
                    <Outlet />
                </div>
            </div>
        </>

    )
}
