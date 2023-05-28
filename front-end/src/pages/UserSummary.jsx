import React from 'react'
import Sidebar from '../components/sidebar/Sidebar'
import Navbar from '../components/navbar/Navbar'
import Summary from '../components/summary/Summary'

export default function UserSummary() {

  return (
    <div className='home-user'>
    <Sidebar />
    <div className="homeContainer">
      <Navbar/>
      <Summary/>
    </div>
  </div>

  )
}
