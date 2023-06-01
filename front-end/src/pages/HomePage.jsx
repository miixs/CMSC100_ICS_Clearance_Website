import { React, useEffect } from 'react';
import { Outlet, redirect } from 'react-router-dom';

import Navbar from '../components/navbar/Navbar';
import Sidebar from '../components/sidebar/Sidebar';

export default function HomePage() {

    // Send a POST request to API to check if the user is logged in. Redirect the user back to / if not logged in
    const checkIfRedirect = async () => {
      const adminCan = ["approver-create"];
      const studentCan = ["summary", "clearance-form"];
      const approverCan = ["view-requests"];
    
      // check if user is logged in
        const res = await fetch("http://localhost:3001/checkifloggedin", {
          method: "POST",
          credentials: "include",
        });
    
        const payload = await res.json();
        if (!payload.isLoggedIn) return redirect("/sign-in");
    
      // get path
      const regex = new RegExp("(?<=/home/).+");
      const subpath = regex.exec(window.location.pathname);
    
      // when path is in /home
      if (!subpath) return;
    
      // check if user should be in page defined by path
      const type = localStorage.getItem("userType");
    
      switch (type) {
        case "admin":     if (!adminCan.includes(subpath)) redirect("/home");break;
    
        case "approver":  if(!approverCan.includes(subpath)) redirect("/home");break;
    
        case "student":   if(!studentCan.includes(subpath)) redirect("/home");break;
        
        // default:          return "what";
      }
    };

    useEffect(() => {checkIfRedirect()}, [window.location.pathname]);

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
