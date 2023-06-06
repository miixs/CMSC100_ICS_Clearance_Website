import React, { useState, useEffect } from "react";
import "./new_accounts.css";
import {CloseOutlined} from '@mui/icons-material'

function StudentDetail({ label, value }) {
    return (
        <div>
            <span className="label">{label}:</span>
            <span className="value">{value}</span>
        </div>
    );
}

export default function NewAccounts() {
    const [newAccounts, setNewAccounts] = useState([]);
    const [advisers, setAdvisers] = useState([]);
    const [adviser, setAdviser] = useState("");
    const [adviserListVisible, setAdviserListVisible] = useState(true);
    const [searchAdviser, setSearchAdviser] = useState("");
    const [selectedAccount, setSelectedAccount] = useState(null);
    const [assignAdviserClicked, setAssignAdviserClicked] = useState(false);
    const [order, setOrder] = useState("ASC");
    const [isSortByA, setSortByA] = useState(false);
    
    const sorting=(col)=>{
        if(order === "ASC"){
            const sorted = [...newAccounts].sort((a,b)=>
                a[col].toLowerCase() > b[col].toLowerCase()? 1: -1
            );
            setNewAccounts(sorted);
            setOrder("DSC");
            setSortByA(true);
        }
        if(order === "DSC"){
            const sorted = [...newAccounts].sort((a,b)=>
                a[col].toLowerCase() < b[col].toLowerCase()? 1: -1
            );
            setNewAccounts(sorted);
            setOrder("ASC");
            setSortByA(false);
        }
    }

    useEffect(() => {
        fetch("http://localhost:3001/get-new-accounts")
            .then((response) => response.json())
            .then((body) => {
                console.log(body);
                setNewAccounts(body);
            });

        fetch("http://localhost:3001/get-advisers")
            .then((response) => response.json())
            .then((body) => {
                console.log(body);
                setAdvisers(body);
            });
    }, []);

    const viewDetail = (newAccount) => {
        setSelectedAccount(newAccount);
    };

    const closeModal = () => {
        setSelectedAccount(null);
        setAssignAdviserClicked(false);
        setSearchAdviser("");
        setAdviser("");
    };

    const assignAdviser = (selectedAdviser) => {
        setSearchAdviser(`${selectedAdviser.fname} ${selectedAdviser.mname} ${selectedAdviser.lname}`);
        setAdviser(selectedAdviser._id);
        setAdviserListVisible(false);
    };

    const handleSearch = (e) => {
        setSearchAdviser(e.target.value);
    };

    const handleAssignAdviserClick = () => {
        setAssignAdviserClicked(true);
        setAdviserListVisible(true);
    };

    const updateNewAccount = (accountId, adviserId) => {
        fetch("http://localhost:3001/update-student-adviser", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ accountId, adviserId }),
        })
            .then((response) => {
                if (response.ok) {
                    console.log("New account updated successfully!");
                    // Update the state or perform any necessary actions after successful update
                } else {
                    throw new Error("Failed to update new account");
                }
            })
            .catch((error) => {
                console.error("Failed to update new account:", error);
            });
    };


    const handleSave = (accountId) => {
        if (adviser) {
            // assignAdviser(accountId);
            updateNewAccount(accountId, adviser);
            closeModal();
            const updatedAccounts = newAccounts.filter(account => account._id !== accountId);
            setNewAccounts(updatedAccounts);
        }
    };

    const deleteAccount = (accountId) => {
        fetch("http://localhost:3001/delete-new-account", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ accountId }),
        })
            .then((response) => {
                if (response.ok) {
                    console.log("Account deleted successfully!");
                } else {
                    throw new Error("Failed to delete account");
                }
            })
            .catch((error) => {
                console.error("Failed to delete account:", error);
            });
        closeModal();
        const updatedAccounts = newAccounts.filter(account => account._id !== accountId);
        setNewAccounts(updatedAccounts);

    };

    const clearSearch = () => {
        setAdviser("");
        setSearchAdviser("");
        setAdviserListVisible(true);
    };


    return (
        <>
        <div className="new-account">  
        <div className="new-account-title">
            <div className="container">
                <div>
                    <span>New Accounts</span>
                </div>
                <div >
                    <span className="sort-by" onClick={()=>sorting("lname")}>Sort by {isSortByA? "Descending" : "Ascending"}</span>
                </div>
                
            </div>
        
        </div>
        <div className="new-account-container">    
            <div className="new-account-wrapper">
                <div className="new-account-table">
     
        <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th >Email</th>
                        <th >Student Number</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {newAccounts.map((newAccount) => (
                        <tr key={newAccount.id}>
                            <td>{newAccount.fname} {newAccount.mname} {newAccount.lname}</td>
                            <td>{newAccount.email}</td>
                            <td>{newAccount.snumber}</td>
                            <td>
                                <button className = "details-button" onClick={() => viewDetail(newAccount)}>Details</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
        </table>
                </div>
            </div>
        </div>      
        </div>

            {selectedAccount && (
                <div className={`modal-overlay ${selectedAccount ? "active" : ""}`}>
                    <div className={`modal ${selectedAccount ? "active" : ""}`}>
                    <div className='top-modal'>
                    <div>
                        <h2>Student Details</h2>
                      </div>
                      
                      <div>
                        <CloseOutlined className='close-button' onClick={closeModal}/>
                        
                      </div>
                  </div>

                        <div className="details-container">
                            <StudentDetail label="First Name" value={selectedAccount.fname} />
                            <StudentDetail label="Middle Name" value={selectedAccount.mname} />
                            <StudentDetail label="Last Name" value={selectedAccount.lname} />
                            <StudentDetail label="Student Number" value={selectedAccount.snumber} />
                            <StudentDetail label="Email" value={selectedAccount.email} />
                            {assignAdviserClicked && (
                                <div className="adviser-list">
                                    <h4>Select Adviser</h4>
                                    <div className="search-bar">
                                        <input
                                            type="text"
                                            placeholder="Search..."
                                            value={searchAdviser}
                                            onChange={handleSearch}
                                            disabled={adviser !== ""}
                                        />
                                        {searchAdviser && (
                                        <button className="clear-search" onClick={clearSearch}>
                                            x
                                        </button>
                                    )}
                                    </div>
                                    {adviserListVisible && (
                                        <div className="adviser-container">
                                            <ul>
                                                {advisers
                                                    .filter(
                                                        (adv) =>
                                                            `${adv.fname} ${adv.mname} ${adv.lname}`.toLowerCase().includes(
                                                                searchAdviser.toLowerCase()
                                                            )
                                                    )
                                                    .map((adv) => (
                                                        <li key={adv._id} onClick={() => assignAdviser(adv)}>
                                                            {adv.fname} {adv.mname} {adv.lname}
                                                            <span className="email">{adv.email}</span>
                                                        </li>
                                                    ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                        <div className="modal-buttons">
                            {!assignAdviserClicked && (
                                <button className="assign-adviser" id = "assign-adviser" onClick={handleAssignAdviserClick}>
                                    Assign Adviser
                                </button>
                            )}
                            {assignAdviserClicked && (
                                <>
                                    <button
                                        className={`save ${adviser ? "" : "disabled"}`}
                                        onClick={() => handleSave(selectedAccount._id)}
                                        disabled={!adviser}
                                    >
                                        Approve Account
                                    </button>
                                    <button className="delete" onClick={() => deleteAccount(selectedAccount._id)}>Decline Account</button>
                        
                                </>
                            )}
                        </div>


                    </div>
                </div>
            )}
        </>
    );
}
