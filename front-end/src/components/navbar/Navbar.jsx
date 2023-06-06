import React from 'react';
import { useNavigate } from 'react-router-dom';
import Cookies from 'universal-cookie';
import './navbar.css';
import { AccountCircleOutlined, LogoutOutlined } from '@mui/icons-material';

export default function Navbar() {
  const moreInfo = JSON.parse(localStorage.getItem('moreInfo'));
  const navigate = useNavigate();


  console.log('moreInfo:', moreInfo);
  function logout() {
    const cookies = new Cookies();
    cookies.remove('authToken');
    localStorage.removeItem('moreInfo');
    navigate('/sign-in');
  }

  return (
    <div className="navbar">
      <div className="navbar-wrapper">
        <div className="text-logo">
          <span>CAS</span>
        </div>
        <div className="items">
          {moreInfo !== null && moreInfo.fname != null? (
            <div className="item">
              <AccountCircleOutlined className="icon" />
              <span>{moreInfo? moreInfo.fname: ''}</span>
            </div>
          ) : null}
          <div className="item">
            <button onClick={logout}>
              <div>
                <LogoutOutlined />
                <span id="logout">Logout</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
