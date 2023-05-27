import React from 'react'
import Sidebar from '../components/sidebar/Sidebar'
import Navbar from '../components/navbar/Navbar'
import Form from '../components/form/Form'


export default function UserForms() {
  return (
    <div className='home-user'>
    <Sidebar />
    <div className="homeContainer">
      <Navbar/>
      <Form/>
    </div>
  </div>

  )
}
