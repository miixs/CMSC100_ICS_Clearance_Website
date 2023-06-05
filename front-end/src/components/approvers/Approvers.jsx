import React, { useEffect, useState } from 'react'
import "./approver.css"
import {CloseOutlined} from '@mui/icons-material'

// function ApproverDetail({ label, value }) {
//   return (
//       <div>
//           <span className="label">{label}</span>
//           <span className="value">{value}</span>
//       </div>
//   );
// }


export default function Approvers() {
 
  const [approvers, setApprovers] = useState([]);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [isOpen, setOpen] = useState(false);
  const [fname, setFname]  = useState('');
  const [mname, setMname]  = useState('');
  const [lname, setLname]  = useState('');
  const [order, setOrder] = useState("ASC");
  const [isSortByA, setSortByA] = useState(false);
  // const [updateApprover, setUpdateApprover] = useState({
  //   fname: moreInfo.fname,
  //   mname: moreInfo.mname,
  //   lname: moreInfo.lname,
  //   cOfficer: moreInfo.cOfficer
  // });

  const sorting=(col)=>{
    if(order === "ASC"){
        const sorted = [...approvers].sort((a,b)=>
            a[col].toLowerCase() > b[col].toLowerCase()? 1: -1
        );
        setApprovers(sorted);
        setOrder("DSC");
        setSortByA(true);
    }
    if(order === "DSC"){
        const sorted = [...approvers].sort((a,b)=>
            a[col].toLowerCase() < b[col].toLowerCase()? 1: -1
        );
        setApprovers(sorted);
        setOrder("ASC");
        setSortByA(false);
    }
}

  const handleFname = (e)=>{
    if(e.target.value === undefined){
      setFname(selectedAccount.fname)
    }
    else{
      setFname(e.target.value);
    }

   
  }

  const handleMname = (e)=>{
    if(e.target.value === undefined){
    
      setMname(selectedAccount.mname)
    }
    else{
      setMname(e.target.value);
    }

  }

  const handleLname = (e)=>{
    if(e.target.value === undefined){
      setLname(selectedAccount.lname)
    }
    else{
      setLname(e.target.value);
    }

  }


  const getApprovers = () => {
      fetch('http://localhost:3001/approvers')
        .then((response)=>response.json())
        .then((body)=>{
          console.log(body);
          setApprovers(body);
        });
  }

  const deleteApprover = (email) => {
    fetch('http://localhost:3001/delete-approver', {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({  email })
    })
    .then(response=>response.json())
    .then(body => {
      if(body.success) alert("Approver Account Deleted Successfully!");
      else alert("No existing application");
      
    })
    .then(()=>{
      getApprovers()
    })
  }

  const updateApprover  = () =>{
    fetch('http://localhost:3001/update-approver', 
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fname: fname === ''? selectedAccount.fname: fname,
        mname: mname === ''? selectedAccount.mname: mname,
        lname: lname === ''? selectedAccount.lname: lname,
        email: selectedAccount.email
      })
    })
    .then(response => response.json())
    .then(body => {
      if(body.success){
        alert("Edited Successfully")
      }
      else{
        alert("Error")
      }
    })
    setOpen(false);
  };


  const closeModal = () => {
    setOpen(false);
  }


  const viewDetail = (approver) => {
    setSelectedAccount(approver);
    setOpen(true);
  };

  useEffect(()=>{
    getApprovers();
  },[]);

  return (
    <>
     <div className="view-approvers">
      <div className='apporver-account'>
        <div className='approver-account-title'>
              <div className="container">
                <div>
                    <span>Approver Accounts</span>
                </div>
                <div>
                    <span className="sort-by" onClick={()=>sorting("lname")}>Sort by {isSortByA? "Descending" : "Ascending"}</span>
                </div>
                
            </div>
        <div className = "approver-account-container">
          <div className="approver-account-wrapper">
            <div className='table-container'>
              <table>
                <thead>
                  <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Actions</th>
                      <th></th>
                  </tr>
                </thead>

                <tbody>
                {approvers.map((approver) => (
                      <tr key={approver.id}>
                          <td>{approver.fname} {approver.mname} {approver.lname}</td>
                          <td>{approver.email}</td>
                          <td>{approver.cOfficer? "Clearance Officer" : "Adviser"} </td>
                          <td>
                            <div className='button-container'>
                              <div>
                              <button onClick={() => viewDetail(approver)}>Edit</button>
                              </div>
                              <div>
                              <button onClick={() => deleteApprover(approver.email)}>Delete</button> 
                              </div>
                            </div>
                          
                               
                          </td>
                      </tr>
                  ))}
                </tbody>
                
            </table>
            </div>

            </div>
        </div>

        </div>
        </div>

        </div>
        
        {isOpen && (selectedAccount && (
    
                <div className={`modal-overlay ${selectedAccount ? "active" : ""}`}>
                <div className={`modal ${selectedAccount ? "active" : ""}`}>
                  <div className='top-modal'>
                    <div>
                        <h2>Edit Approver</h2>
                      </div>
                      
                      <div>
                        <CloseOutlined className='close-button' onClick={closeModal}/>
                        
                      </div>
                  </div>
          
                    


                    <form onSubmit={updateApprover}>
                    <div className="details-container">
                          <div className='input-field'>
                              <label>First Name</label>
                                <br/>
                                <input type="text" className='form-control'  placeholder="Please enter first name" onChange={handleFname} defaultValue={selectedAccount.fname}  />
                             
                            </div>
                            <div className='input-field'>
                                <label>Middle Name</label>
                                <br/>
                                <input type="text" className='form-control'  placeholder="Please middle name " onChange={handleMname} defaultValue={selectedAccount.mname} />
                            </div>
                            <div className='input-field'>
                                <label>Last Name</label>
                                <br/>
                                <input type="text" className='form-control' placeholder="Please last name" onChange={handleLname} defaultValue={selectedAccount.lname} />
                            </div>
                            {/* <div className='input-field'>
                                <label>Clearance Officer</label>
                                <br/>
                                <input type="cOfficer" className='form-control'  placeholder="Please identify" onChange={handleCofiicer} defaultValue={selectedAccount.cOfficer}/>
                            </div> */}
                        
                    </div>
                    <div className="modal-buttons">
                          <button  className="edit-approver"  >
                              Edit Approver
                      </button>
          

                    </div>

                    </form>             
                </div>
                
            </div>
            
        )

        )}
      {/* <div className='view-approvers'>
      <div className="approver-account"> 
     
      <div className="approver-account-title">
      <span>Approver Accounts</span>
     
      <div className="approver-account-container">    
          <div className="approver-account-wrapper">
              <div className="approver-account-table">

              <table>
              <thead>
                  <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Actions</th>
                  </tr>
              </thead>
              <tbody>
                  {approvers.map((approver) => (
                      <tr key={approver.id}>
                          <td>{approver.fname} {approver.mname} {approver.lname}</td>
                          <td>{approver.email}</td>
                          
                          <td>
                              <button onClick={() => viewDetail(approver)}>Details</button>
                          </td>
                      </tr>
                  ))}
                </tbody>
                </table>
                </div>
              </div>
          </div>
        </div>      
      </div>
      </div> */}
    </>

  )
}
