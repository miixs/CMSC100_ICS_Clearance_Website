import React from 'react'
import './pages.css'
import { Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react';


import Cookies from 'universal-cookie';

export default function SignIn() {
  const navigate = useNavigate();
  const [err, setErr] = useState(<></>);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  //redirect when login is successful
  useEffect(() => {
    if (isLoggedIn) {
      navigate("/home")

      if (JSON.parse(localStorage.getItem("moreInfo")).cOfficer != null) {
        navigate("/approver-dashboard");
      }
    }
  }, [isLoggedIn, navigate])

  function logIn(e) {
    e.preventDefault();

    fetch("http://localhost:3001/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: document.getElementById("l-email").value,
          password: document.getElementById("l-password").value
        })
      })
      .then(response => response.json())
      .then(body => {
        if (body.success) {
          setErr(<></>);
          setIsLoggedIn(true)
          // successful log in. store the token as a cookie
          const cookies = new Cookies()
          cookies.set(
            "authToken",
            body.token,
            {
              path: "localhost:3001/",
              age: 60 * 60,
              sameSite: false
            });

          localStorage.setItem("userType", body.type);
          localStorage.setItem("moreInfo", JSON.stringify(body.moreInfo));


        } else {
          setErr(() => {
            switch (body.err) {
              case "not exist":
                return (
                  <div className="error-message">
                    The account you are trying to acces does not exist
                  </div>
                );
              case "password wrong":
                return (
                  <div className="error-message">
                    The password given is incorrect. Please check if the email or password is correct
                  </div>
                );
              case "not yet approved":
                return (
                  <div className="error-message">
                    The account you are trying to access is not yet approved by the admins
                  </div>
                );
              default:      // what
                return (
                  <div className="error-message">
                    what
                  </div>
                );
            }
          });
        }
      });

  }

  return (
    <div className="sign-container">
      <div className='auth-form-container'>
        <div className='auth-form-container-wrapper'>
          <div className='auth-form-container-form'>
            <div class="form-login">
              <span class="title">Sign In</span>
              <form >
                {err}
                <div class="input-field">
                  <input type="email" id="l-email" placeholder='Enter your email' required />
                  {/* <i class="uil uil-envelope icon"></i> */}
                </div>
                <div class="input-field">
                  <input type="password" id="l-password" placeholder='Enter your password' required />
{/* 
                  <i class="uil uil-lock icon" ></i>
                  <i class="uil uil-eye-slash showHidePw"></i> */}
                </div>
                {/* <div className='forgot-password'>
                  <a href='' className='forgot'>Forgot password?</a>
                </div> */}
                <div className='submit-button'>
                  <button onClick={logIn} className='submit'>Log In</button>
                </div>
                {/* <button>Login</button> */}
              </form>
              <div className='not-registered'>
                <span>Don't have an account yet?</span>
                <Link className="signup-link" to={'/signup'}>Register here</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

  )
}
