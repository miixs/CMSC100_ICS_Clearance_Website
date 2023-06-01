import React, { useEffect } from 'react'
import './form.css'
import { useState } from 'react'
// import {useState} from 'react';

export default function Form() {
  // const [showButtons, setShowButtons] = useState(false);
  // const [showFirstInput, setShowFirstInput] = useState(false);
  // const [showSecondInput, setShowSecondInput] = useState(false);

  // const handleGraduatingButtonClick = () =>{
  //   setShowButtons(true);
  //   setShowFirstInput(false);
  //   setShowSecondInput(false);
  // }

  // const handleGraduatingButtonUnClick = () =>{
  //   setShowButtons(false);
  //   setShowSecondInput(false);
  //   setShowFirstInput(false);
  // }

  // const handleFirstInput = () =>{
  //   setShowFirstInput(true);
  //   setShowButtons(false);
  //   setShowSecondInput(false);
    
  // }

  // const handleSecondInput = () =>{
  //   setShowFirstInput(false);
  //   setShowButtons(false);
  //   setShowSecondInput(true);
    
  // }  

  const[githubLink,setGithubLink] = useState('');
  const[request, setRequest] = useState({
    fname: localStorage.getItem("fname"),
    mname: localStorage.getItem("mname"),
    lname: localStorage.getItem("lname"),
    snumber: localStorage.getItem("snumber"),
    email: localStorage.getItem("email"),

  });

  function handleLink(e){
    setGithubLink(e.target.value)
  }

  const createRequest = (e) => {
  
    const studentRequest = {...request, githubLink} 

    fetch('http://localhost:3001/create-request',{
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(studentRequest)
    })

      .then(response=>response.json())
      
      alert('Clearance Request Submitted')
  }

  const getRequest = async (e) => {
    const result = await fetch('http://localhost:3001/get-my-request' );
    // if (result.body) console.log(result.body);
    
  }

  useEffect(()=>{
    getRequest()
  }, [request.snumber])



  return (
  
    <div className='clearance-form'>
    <div className="clearance-form-container">
      <div className = "clearance-title"> 
        <span>Clearance Form</span>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      </div>
      
    </div>
    <hr/>
    <div className="form-container">
      <div class = "form-title"> 
        <span>Application</span>
      
        <div className ='application-container'>
          <div className='application-wrapper'>
            <form onSubmit={createRequest}>
            <div className='application-top'>
              <div class="application-input-field">
                <input type="text"  value={request.fname} />
              </div>
              <div class="application-input-field">
                <input type="text" value={request.mname} />
              </div>
              <div class="application-input-field">
                <input type="text" value={request.lname} />
              </div>
      
            </div>
            
            <div className='application-center'>
              <div class="application-input-field">
                  <input type="text"  value={request.snumber} />
              </div>
              <div class="application-input-field">
                <input type="text" value={request.email} />
              </div>
              <div class="application-input-field">
                <input type="text"  placeholder= "Enter your github link"  onChange={handleLink} required/>
              </div>
            </div>
            
{/* 
            <div className='application-bottom'>  
              <span>
                Github Link:
              </span>
              <div className='github-input'>
                <input type="text" placeholder= "Enter your github link" required/>
              </div>
            </div> */}
            {/* <div className='application-bottom'>  
              <span>
                Reason for Clearance:
              </span>
              <div class="application-input-field-radio">
                <input type="radio" onClick={handleGraduatingButtonClick} id="graduating" name= "reason" value="Graduating"/> 
                
                <label for ="graduating"> Graduating</label>
              </div>
              <div class="application-input-field-radio">
                <input type="radio" onClick={handleFirstInput} id="shifting" name= "reason" value="Shifting"/>
                <label for ="shifting"> Shifting/Transferring</label>
              </div>
              <div class="application-input-field-radio">
                <input type="radio" onClick={handleGraduatingButtonUnClick} id="tor" name= "reason" value="Certificate"/>
                <label for ="tor"> Certificate/Transcript of Records</label>
              </div>
              <div class="application-input-field-radio">
                <input type="radio" onClick={handleSecondInput} id="others" name= "reason" value="Certificate"/>
                <label for ="others"> Others</label>
              </div>           
            </div> */}
            
            
            {/* {showButtons && ( 
              <div className='graduating-choice'>
                <div class="application-input-field-radio">
                <input type="radio" id="first" name= "semester" value="Graduating"/> 
                <label for = "first" > 1st Semester</label>
                </div>
                <div class="application-input-field-radio">
                <input type="radio"  id="second" name= "semester" value="Graduating"/> 
                <label for = "second" > 2nd Semester</label>
                </div>
                <div class="application-input-field-radio">
                <input type="radio"  id="midyear" name= "semester" value="Graduating"/> 
                <label for = "midyear" > Midyear</label>
                </div>

              </div>
            )}

              
            {showFirstInput && (
              <div className='text-choice'>
                <input type="text" placeholder= "Please specify College/University" required/>
              </div>
            )
              
            }

            
            {showSecondInput && (
              <div className='text-choice'>
                <input type="text" placeholder= "Please specify" required/>
              </div>
            )
              
            } */}

            <div className='submit-application'>
              <button disabled={request.status == 'Open'}>
                <span>Submit</span>
              </button>
            </div>
            
            </form>
            </div>
            


          

          </div>
          
        </div>
    </div>
    

      
    </div>
    
  

   
  )
}
