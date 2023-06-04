import React from 'react'
import './pages.css'
import Sidebar from '../components/sidebar/Sidebar';
import Navbar from '../components/navbar/Navbar';
import Dashboard from '../components/dashboard/Dashboard';

export default function UserDashboard() {

    return (
        <>
            {/* <div>UserDashboard, {username}</div> */}
            <div className='home-user'>
              <Sidebar />
              <div className="homeContainer">
                <Navbar/>
                <Dashboard/>
              </div>
            </div>

            
        </>
        
    )
}
