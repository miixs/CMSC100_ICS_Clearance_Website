import React, { useState, useEffect } from "react";
import './new_accounts.css';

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
    const [adviser, setAdviser] = useState("Select adviser");
    const [selectedAccount, setSelectedAccount] = useState(null);

    useEffect(() => {
        fetch('http://localhost:3001/get-new-accounts')
            .then(response => response.json())
            .then(body => {
                console.log(body);
                setNewAccounts(body);
            })

        fetch('http://localhost:3001/get-advisers')
            .then(response => response.json())
            .then(body => {
                console.log(body);
                setAdvisers(body);
            })
    }, []);

    const viewDetail = (newAccount) => {
        setSelectedAccount(newAccount);
    }

    const closeModal = () => {
        setSelectedAccount(null);
    };

    const assignAdviser = (e) => {
        setAdviser(e.target.value)
    }

    return (
        <>
            {
                newAccounts.map((newAccount) => (
                    <tr key={newAccount.id}>
                        <td>{newAccount.fname}</td>
                        <td>{newAccount.email}</td>
                        <td>{newAccount.snumber}</td>
                        <td><button onClick={() => viewDetail(newAccount)}>Details</button></td>
                    </tr>
                ))
            }
            {selectedAccount && (
                <div className="modal-overlay">
                    <div className="modal">
                        <h2>Student Details</h2>
                        <div className="details-container">
                            <StudentDetail label="First Name" value={selectedAccount && selectedAccount.fname} />
                            <StudentDetail label="Middle Name" value={selectedAccount && selectedAccount.mname} />
                            <StudentDetail label="Last Name" value={selectedAccount && selectedAccount.lname} />
                            <StudentDetail label="Student Number" value={selectedAccount && selectedAccount.snumber} />
                            <StudentDetail label="Email" value={selectedAccount && selectedAccount.email} />
                            <StudentDetail label="Adviser" value={selectedAccount && selectedAccount.adviser} />
                            <select onChange={assignAdviser}>
                                <option value="Select adviser">-- Select adviser --</option>
                                {
                                    advisers.map((adv) => (
                                        <option value={adv._id}>{adv.fname} {adv.mname} {adv.lname}</option>
                                    ))
                                }
                            </select>
                            {/* Add additional details */}
                        </div>
                        <button className="save" onClick={assignAdviser}> Save </button>
                        <button className="close" onClick={closeModal}> Close </button>
                    </div>
                </div>
            )}
        </>
    );
}
