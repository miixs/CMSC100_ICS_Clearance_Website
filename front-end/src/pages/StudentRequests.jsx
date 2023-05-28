import React from "react"

import Navbar from '../components/navbar/Navbar';
import Sidebar from '../approverComponents/sidebar/Sidebar';
import Header from '../approverComponents/header/Header';
import Requests from '../approverComponents/requests/Requests';
import Functions from '../approverComponents/functions/Functions';

export default function StudentRequests() {

    return (
        <>
            <div className='home-user'>
                <Sidebar />
                <div className="homeContainer">
                    <Navbar />
                    <Header />
                    <Functions />
                    <Requests />
                </div>
            </div>
        </>
    );
}