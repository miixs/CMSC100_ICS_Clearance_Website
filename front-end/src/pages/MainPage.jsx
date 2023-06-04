import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import './pages.css'

export default function MainPage() {
  return (
    <>  
    
        <div className='main-page-container'>
            
            <div className='welcome-container'>
                <div className='logo-container'>
                    <img className='main-logo' src="/assets/images/ics.png" alt=""/>
                    </div>
                <div className='welcome-container-wrapper'>
                    <div>
                        <span> Welcome to the ICS Clearance Approval System </span>
                    </div>
                    <div className='signin-button-container'>
                        <button  className='sign-in'>
                            <Link className='signin-link' to = {'/sign-in'}>Sign In</Link>
                        </button>
                    </div>
                    
                </div>
                
            </div>
        </div>

        
    </>
    
  )
}
