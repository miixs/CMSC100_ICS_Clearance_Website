import React from 'react'
import './sidebar.css'
import {GridViewOutlined, MailOutlineRounded, DescriptionOutlined, ArticleOutlined} from '@mui/icons-material'
import {Link} from 'react-router-dom'

export default function Sidebar() {
  return (
    <div className='sidebar'>
        <div className='top'>
            <div className='top-container'><img src ='/assets/images/ics.png' className='ics-logo'/>
            
            <span className='logo'>
                 Institute of 
                <div className='logo-half'>Computer Science <span>CAS</span></div>
            </span>
            </div>
        </div>
        {/* <hr/> */}
        <div className='center'>
            <ul className='menu'>
                <Link to = {'/user-dashboard'} className='menu-link'>
                <li className='menu-list'>  
                
                    <GridViewOutlined className='icon-menu'/>
                    <span>Dashboard</span>
               
                </li>
                </Link>  
                <li className='menu-list'>
                    <MailOutlineRounded className='icon-menu'/>
                    <span>Messages</span>
                </li>
                <Link to = {'/user-clearance-form'} className='menu-link'>
                <li className='menu-list' >
                
                    <ArticleOutlined className='icon-menu'/>
                    <span>Clearance Form</span>
                
                </li>
                </Link>
                <Link to = {'/user-summary'} className='menu-link'>
                <li className='menu-list'>
                
                    <DescriptionOutlined className='icon-menu'/>
                    <span>Status</span>
                </li>
                </Link>
            </ul>
        </div>
        
    </div>
  )
}
