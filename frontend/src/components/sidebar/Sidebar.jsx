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
                <li className='menu-list'>  
                <Link to = {'/user-dashboard'} className='menu-link'>
                    <GridViewOutlined className='icon-menu'/>
                    <span>Dashboard</span>
                </Link>  
                </li>
                <li className='menu-list'>
                    <MailOutlineRounded className='icon-menu'/>
                    <span>Messages</span>
                </li>
                <li className='menu-list' >
                <Link to = {'/user-clearance-form'} className='menu-link'>
                    <ArticleOutlined className='icon-menu'/>
                    <span>Clearance Form</span>
                </Link>
                </li>
                <li className='menu-list'>
                <Link to = {'/user-summary'} className='menu-link'>
                    <DescriptionOutlined className='icon-menu'/>
                    <span>Status</span>
                </Link>
                </li>
            </ul>
        </div>
        
    </div>
  )
}
