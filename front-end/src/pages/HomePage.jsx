import { React, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';

import Navbar from '../components/navbar/Navbar';
import Sidebar from '../components/sidebar/Sidebar';
import './pages.css'


export default function HomePage() {

  const navigate = useNavigate();

    // Send a POST request to API to check if the user is logged in. Redirect the user back to / if not logged in
    const checkIfRedirect = async () => {
      const adminCan = ["approver-create", "view-new-accounts", "view-approver-accounts"];
      const studentCan = ["summary", "clearance-form"];
      const approverCan = ["view-requests"];

    
      // check if user is logged in
        const res = await fetch("http://localhost:3001/checkifloggedin", {
          method: "POST",
          credentials: "include",
        });
    
        const payload = await res.json();
        if (!payload.isLoggedIn) return 1;

        if (!localStorage.getItem("moreInfo")) return 1;
   

      // get path
      const regex = new RegExp("(?<=/home/).+(?=/.+)");
      const subpath = regex.exec(window.location.pathname);

      // when path is in /home
      if (!subpath) return 0;
    
      // check if user should be in page defined by path
      const type = localStorage.getItem("userType");

    
      switch (type) {
        case "admin":     return !adminCan.includes(subpath[0])? 2: 0;
    
        case "approver":  return !approverCan.includes(subpath[0])? 2: 0;
    
        case "student":   return !studentCan.includes(subpath[0])? 2: 0;
        
        default:          return 0;     // what
      }

      return 0;
    };

    useEffect(() => {
      checkIfRedirect()
        .then(val => {
          console.log(val);
          switch (val) {
            case 0: break;
            case 1: navigate("/sign-in"); break;
            case 2: navigate("/home"); break;
            default: // what
          }
        });
    }, [window.location.pathname]);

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
