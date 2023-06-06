import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './pages.css';

export default function SignUp() {
  const navigate = useNavigate();
  const [fnameError, setFnameError] = useState('');
  const [lnameError, setLnameError] = useState('');
  const [snumberError, setSnumberError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [isRegistered, setIsRegistered] = useState(false);

  // Redirect when sign up is successful
  useEffect(() => {
    if (isRegistered) {
      navigate('/sign-in');
    }
  }, [isRegistered, navigate]);

  function handleInputChange(event) {
    const { id, value } = event.target;

    switch (id) {
      case 's-fname':
        setFnameError(value ? '' : 'First name is required');
        break;
      case 's-lname':
        setLnameError(value ? '' : 'Last name is required');
        break;
      case 's-snumber':
        setSnumberError(value ? '' : 'Student number is required');
        break;
      case 's-email':
        setEmailError(
          value ? (value.endsWith('@up.edu.ph') ? '' : 'Invalid email format') : 'Email is required'
        );
        break;
      case 's-password':
        setPasswordError(value ? '' : 'Password is required');
        break;
      default:
        break;
    }
  }

  function signUp(e) {
    e.preventDefault();

    // Validate all fields
    if (!validateFields()) {
      return;
    }

    fetch('http://localhost:3001/signup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fname: document.getElementById('s-fname').value,
        mname: document.getElementById('s-mname').value,
        lname: document.getElementById('s-lname').value,
        snumber: document.getElementById('s-snumber').value,
        email: document.getElementById('s-email').value,
        password: document.getElementById('s-password').value,
        type: 'student',
      }),
    })
      .then((response) => response.json())
      .then((body) => {
        if (body.success) {
          setIsRegistered(true);
          alert('Successfully signed up!');
        } else {
          alert('Sign up failed');
        }
      });
  }

  function validateFields() {
    const fname = document.getElementById('s-fname').value;
    const lname = document.getElementById('s-lname').value;
    const snumber = document.getElementById('s-snumber').value;
    const email = document.getElementById('s-email').value;
    const password = document.getElementById('s-password').value;

    setFnameError(fname ? '' : 'First name is required');
  
    setLnameError(lname ? '' : 'Last name is required');
    setSnumberError(snumber ? '' : 'Student number is required');
    setEmailError(email ? (email.endsWith('@up.edu.ph') ? '' : 'Invalid email format') : 'Email is required');
    setPasswordError(password ? '' : 'Password is required');

    return fname && lname && snumber && email && password && email.endsWith('@up.edu.ph');
  }

  return (
    <div className="sign-container">
      <div className="auth-form-container">
        <div className="auth-form-container-wrapper">
          <div className="auth-form-container-form">
            <div className="form-login">
              <span className="title">Sign Up</span>
              <form id="sign-up">
                <div className="input-field">
                  <input
                    type="text"
                    id="s-fname"
                    placeholder="Enter your first name"
                    onChange={handleInputChange}
                  />

                </div>
                <div className='validator'>
                    {fnameError && <span className="input-error">{fnameError}</span>}
                  </div>
                <div className="input-field">
                  <input
                    type="text"
                    id="s-mname"
                    placeholder="Enter your middle name"
                    onChange={handleInputChange}
                    required
                  />
                  
                </div>
                <div className="input-field">
                  <input
                    type="text"
                    id="s-lname"
                    placeholder="Enter your last name"
                    onChange={handleInputChange}
                    required
                  />
                 
                </div>
                <div className="validator">
                  {lnameError && <span className="input-error">{lnameError}</span>}
                </div>

                <div className="input-field">
                  <input
                    type="text"
                    id="s-snumber"
                    placeholder="Enter your student no."
                    onChange={handleInputChange}
                    required
                  />
                
                </div>
                <div className="validator">
                {snumberError && <span className="input-error">{snumberError}</span>}
                </div>
                <div className="input-field">
                  <input
                    type="email"
                    id="s-email"
                    placeholder="Enter your email"
                    onChange={handleInputChange}
                    required
                  />
                  
                </div>
                <div className="validator">
                  {emailError && <span className="input-error">{emailError}</span>}
                </div>
                <div className="input-field">
                  <input
                    type="password"
                    id="s-password"
                    placeholder="Create a password"
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="validator">
                {passwordError && <span className="input-error">{passwordError}</span>}
                </div>
        

                <div className="register-button">
                  <div className="reg">
                    <button onClick={signUp} className="register">
                      Register
                    </button>
                  </div>
                  <button type="reset" className="register">
                    Reset
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
