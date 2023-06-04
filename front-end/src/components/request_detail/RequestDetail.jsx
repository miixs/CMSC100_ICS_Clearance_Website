import { useParams, useLocation } from "react-router-dom";
import { useState } from "react";

// import Sidebar from "../appr_sidebar/Sidebar";
// import Navbar from "../navbar/Navbar";

// import Box from '@mui/material/Box';
// import Button from '@mui/material/Button';
// import Typography from '@mui/material/Typography';
// import Modal from '@mui/material/Modal';

export default function RequestDetail() {
    let { name } = useParams();
    const location = useLocation();
    const request = location.state.request;
    const [in_remark, setIn_remark] = useState("");

    const handleAccept = () => {
        fetch("http://localhost:3001/update-request",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    snumber: request.snumber,
                    advApproved: request.advApproved,
                    cloApproved: true,
                    remark: in_remark,
                    step: 6
                })
            })
            .then(response => response.json())
            .then(body => {
                if (body.success) {
                    alert("Approved")
                }
                else { alert("Error") }
            })

    };

    const handleReturn = () => {
        fetch("http://localhost:3001/update-request",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    snumber: request.snumber,
                    advApproved: request.advApproved,
                    cloApproved: false,
                    remark: in_remark,
                    step: 5,
                })
            })
            .then(response => response.json())
            .then(body => {
                if (body.success) {
                    alert("Returned with remarks")
                }
                else { alert("Error") }
            })

    };

    const handleRemarkField = (e) => {
        setIn_remark(e.target.value);
    };

    return (
        <>
            <div className="detail">
                <div className="detail-header">
                    {name}
                </div>
                <div className="detail-body">
                    Student number: {request.snumber}<br />
                    Email: {request.email}<br />
                    Application submitted on: {request.date}<br />
                    Github Link:{request.githubLink}<br />
                    Adviser: {request.adviser}<br />
                    Remark/s: {request.remark}<br />
                </div>
                <div className="detail-buttons">
                    <button onClick={handleAccept}>Accept</button>
                    <input type="text" name="remark" id="remark" onChange={handleRemarkField} />
                    <button onClick={handleReturn}>Return Submission</button>
                </div>
            </div>
        </>
    )
}