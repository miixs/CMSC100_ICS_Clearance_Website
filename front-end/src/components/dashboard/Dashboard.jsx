import React from 'react'
import './dashboard.css'

export default function Dashboard() {
    const userType = localStorage.getItem("userType");
    const fname = localStorage.getItem("fname")
    const lname = localStorage.getItem("lname")
    return (
        <div className="dashboard">
            <div className='dashboard-container'>
                <div className='wrapper'>
                    <div className='greeting'>
                        <span>Good day, </span><span className='name'>{fname} {lname}!</span>
                    </div>
                    <div className='description-container'>
                        <span className="description">
                            Welcome to the new Clearance Approval System of Institute of Computer Science! This is system is a group project and will remain under development until further notice. To help us improve this, kindly report us if you encounter any problems such as errors and bugs.  
                            <br/>
                            <br/>
                            This system is currently being created by Jean Baldopeña, Darwin Calub, Marcel Luneza, and Aljon Novelo with the coordination of ICS.
                       </span>
                    </div>

                </div>

            </div>

        </div>
    )
}
