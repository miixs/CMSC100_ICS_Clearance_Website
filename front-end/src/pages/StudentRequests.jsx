import React from "react"

import Navbar from '../components/navbar/Navbar';
import Sidebar from '../approverComponents/sidebar/Sidebar';
import Requests from '../approverComponents/requests/Requests';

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