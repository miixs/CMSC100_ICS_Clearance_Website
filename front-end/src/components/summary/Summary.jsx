import React from 'react'
import './summary.css'

export default function Summary() {
    

    const dummyData = [
        {id:1, upmail: "jsdelacruz@up.edu.ph", date: "28 MAY 2023", remarks: "None",  action: "Requested", status: "Pending"},
        {id:2, upmail: "approver@up.edu.ph", date: "28 MAY 2023", remarks: "None", action: "Approved", status: "Pending" },
        {id:3, upmail: "approver@up.edu.ph", date: "28 MAY 2023", remarks: "None", action: "Requested", status: "Pending" },  
        {id:4, upmail: "cofficer@up.edu.ph", date: "28 MAY 2023", remarks: "None", action: "Approved", status: "Cleared" },
    ]

    
    return (
        <div className="summary">
        <div className='container'>
        <div className='summary-title'>
        <span>
            Summary
        </span>
        <div className = "summary-container">
            <div className="summary-wrapper">
            <div className='table-container'>
            <table>
                <tr>
                    <th>Date Created</th>
                    <th>Action</th>
                    <th>Remarks</th>
                    <th>Commited by</th>
                    <th>Status</th>
                    <th></th>
                </tr>
                {
                dummyData.reverse().map((item)=>(
                    <tr key = {item.id}>
                        <td>{item.date}</td>
                        <td>{item.action}</td>
                        <td>{item.remarks}</td>
                        <td>{item.upmail}</td>
                        <td>{item.status}</td>
                        <td><button className='close'>Close</button></td>
                    </tr>
                ))}
                
            </table>
            </div>

            </div>
        </div>

        </div>
        </div>

        </div>
        

    )
}
