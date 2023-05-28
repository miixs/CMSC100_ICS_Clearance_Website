import React from 'react'
import './form.css'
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
  const username = localStorage.getItem("username")
  const mname = localStorage.getItem("middle")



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
            <div className='application-top'>
              <div class="application-input-field">
                <input type="text"  value={username} />
              </div>
              <div class="application-input-field">
                <input type="text" value={mname} />
              </div>
              <div class="application-input-field">
                <input type="text" value={'Dela Cruz'} />
              </div>
      
            </div>
            
            <div className='application-center'>
              <div class="application-input-field">
                  <input type="text"  value={'2021-12345'} />
              </div>
              <div class="application-input-field">
                <input type="text" value={'jsdelacruz@up.edu.ph'} />
              </div>
              <div class="application-input-field">
                <input type="text" placeholder= "Enter your github link" />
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
              <button >
                <span>Submit</span>
              </button>
            </div>
            
          
            </div>
          


          

          </div>
          
        </div>
    </div>
    

      
    </div>
    
  

   
  )
}
