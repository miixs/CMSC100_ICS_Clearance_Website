import React from 'react'
import './sidebar.css'
import { GridViewOutlined, MailOutlineRounded, DescriptionOutlined, ArticleOutlined } from '@mui/icons-material'
import { Link } from 'react-router-dom'

export default function Sidebar() {
    const userType = localStorage.getItem("userType");

    // will determine what user will see depending on userType
    const switchRender = () => {
        switch (userType) {

            /* what student user sees */
            case "student":
                return (
                    <>
                        <Link to={'/home'} className='menu-link'>
                            <li className='menu-list'>

                                <GridViewOutlined className='icon-menu' />
                                <span>Dashboard</span>

                            </li>
                        </Link>

                        <li className='menu-list'>
                            <MailOutlineRounded className='icon-menu' />
                            <span>Messages</span>
                        </li>
                        <Link to={'clearance-form'} className='menu-link'>
                            <li className='menu-list' >

                                <ArticleOutlined className='icon-menu' />
                                <span>Clearance Form</span>

                            </li>
                        </Link>
                        {/* <Link to={'summary'} className='menu-link'>
                            <li className='menu-list'>

                                <DescriptionOutlined className='icon-menu' />
                                <span>Status</span>
                            </li>
                        </Link> */}
                    </>
                );

            /* what approver user sees */
            case "approver":
                return (
                    <>
                        <Link to={'/approver-dashboard'} className='menu-link'>
                            <li className='menu-list'>

                                <GridViewOutlined className='icon-menu' />
                                <span>Dashboard</span>

                            </li>
                        </Link>

                        <Link to={'view-requests'} className='menu-link'>
                            <li className='menu-list' >

                                <ArticleOutlined className='icon-menu' />
                                <span>View Requests</span>

                            </li>
                        </Link>

                    </>
                );



            /* what admin user sees */
            case "admin":
                return (
                    <>
                        <Link to={'approver-create'} className='menu-link'>
                            <li className='menu-list' >
                                <ArticleOutlined className='icon-menu' />
                                <span>Create New Approver Account</span>
                            </li>
                        </Link>
                        <Link to={'view-requests'} className='menu-link'>
                            <li className='menu-list' >

                                <ArticleOutlined className='icon-menu' />
                                <span>View Requests</span>

                            </li>
                        </Link>
                        <Link to={'view-new-accounts'} className='menu-link'>
                            <li className='menu-list' >

                                <ArticleOutlined className='icon-menu' />
                                <span>View New Accounts</span>

                            </li>
                        </Link>
                        <Link to={'view-approver-accounts'} className='menu-link'>
                            <li className='menu-list' >

                                <ArticleOutlined className='icon-menu' />
                                <span>View Approver Accounts</span>

                            </li>
                        </Link>
                    </>
                );


            default:
                return (<>errorMessage</>);
        }
    };

    return (
        <div className='sidebar'>
            <div className='top'>
                <div className='top-container'><img src='/assets/images/ics.png' className='ics-logo' />

                    <span className='logo'>
                        Institute of
                        <div className='logo-half'>Computer Science <span></span></div>
                    </span>
                </div>
            </div>
            {/* <hr/> */}
            <div className='center'>
                <ul className='menu'>


                    {switchRender()}

                    {/* original contents*/}
                    {/*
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
                */}
                </ul>
            </div>

        </div>
    )
}
