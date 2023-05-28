import React from "react"

import Navbar from '../components/navbar/Navbar';
import Sidebar from '../components/appr_sidebar/Sidebar';
import Requests from '../components/requests/Requests';

export default function StudentRequests() {

    return (
        <>
            <div className='home-user'>
                <Sidebar />
                <div className="homeContainer">
                    <Navbar />
                    <Requests />
                </div>
            </div>
        </>
    );
}