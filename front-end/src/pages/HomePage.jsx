import React from 'react';
import { Outlet } from 'react-router-dom';

import Navbar from '../components/navbar/Navbar';
import Dashboard from '../components/dashboard/Dashboard';
import Sidebar from '../components/sidebar/Sidebar';

export default function HomePage() {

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
