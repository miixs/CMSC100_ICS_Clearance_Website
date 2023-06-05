import React from 'react'
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'
import './pages.css'

export default function SignUp() {
  const navigate = useNavigate();
  const [isRegistered, setIsRegistered] = useState(false);

    //redirect when sign up is successful
    useEffect(()=>{
      if(isRegistered){
        navigate("/sign-in")
      }
    }, [isRegistered, navigate])

  function signUp(e) {
    e.preventDefault();

  
    // form validation goes here 

    fetch("http://localhost:3001/signup",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fname: document.getElementById("s-fname").value,
          mname: document.getElementById("s-mname").value,
          lname: document.getElementById("s-lname").value,
          snumber: document.getElementById("s-snumber").value,
          email: document.getElementById("s-email").value,
          password: document.getElementById("s-password").value,
          type: "student",
        })
      })
      .then(response => response.json())
      .then(body => {
        if (body.success) {
          setIsRegistered(true);
          alert("Successfully sign up!")
        }
        else { alert("Sign up failed")}
      })
   
  }

  

  return (
    <div className='sign-container'>
    <div className='auth-form-container'>
    <div className='auth-form-container-wrapper'>
      <div className='auth-form-container-form'>
        <div class = "form-login">
          <span class = "title">Sign Up</span>
          <form id="sign-up">
            <div class="input-field">
              <input type="text" id= "s-fname" placeholder='Enter your first name' />
              {/* <i class = "uil uil-user icon"></i> */}
            </div>
            <div class="input-field">
              <input type="text" id= "s-mname" placeholder='Enter your middle name' required/>
              {/* <i class = "uil uil-user icon"></i> */}
            </div>
            <div class="input-field">
              <input type="text" id= "s-lname" placeholder='Enter your last name' required/>
              {/* <i class = "uil uil-user icon"></i> */}
            </div>
            <div class="input-field">
              <input type="text" id= "s-snumber" placeholder='Enter your student no.' required/>
              {/* <i class = "uil uil-user-square icon"></i> */}
            </div>
            <div class="input-field">
              <input type="email" id= "s-email" placeholder='Enter your email' required/>
              {/* <i class = "uil uil-envelope icon"></i> */}
            </div>
            <div class = "input-field">
              <input type="password" id = "s-password" placeholder = 'Create a password'required/>
              {/* <i class = "uil uil-lock icon" ></i> */}
              {/* <i class = "uil uil-eye-slash showHidePw"></i> */}
            </div>
        
            <div className='register-button'>
                <div className='reg'>
                    <button onClick={signUp} className='register'>Register</button>
                </div>
              <button type="reset"className='register'>Reset</button>
            </div>
          </form>
      </div>
      </div>
    </div>
    </div>
  </div>
  )
}
