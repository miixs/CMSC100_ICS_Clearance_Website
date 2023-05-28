import React from 'react';

import Navbar from '../components/navbar/Navbar';
import Dashboard from '../components/dashboard/Dashboard';
import Sidebar from '../approverComponents/sidebar/Sidebar';

export default function ApproverDashboard() {

    return (
        <>
            {/* <div>ApproverDashboard, {username}</div> */}
            <div className='home-user'>
                <Sidebar />
                <div className="homeContainer">
                    <Navbar />
                    <Dashboard />
                </div>
            </div>


        </>

    )
}
