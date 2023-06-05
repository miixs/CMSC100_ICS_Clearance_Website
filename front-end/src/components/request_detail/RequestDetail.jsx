import { useParams, useLocation, useNavigate } from "react-router-dom";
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
    const navigate = useNavigate();

    const handleAcceptClo = () => {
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
                    remark: request.remark,
                    status: "Cleared",
                    step: 3
                })
            })
            .then(response => response.json())
            .then(body => {
                if (body.success) {
                    alert("Approved");
                    navigate("/approver-dashboard/view-requests")
                }
                else { alert("Error") }
            })

    };

    const handleAcceptAdv = () => {
        fetch("http://localhost:3001/update-request",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    snumber: request.snumber,
                    advApproved: true,
                    cloApproved: request.cloApproved,
                    remark: request.remark,
                    step: 2,
                    status: request.status,

                })
            })
            .then(response => response.json())
            .then(body => {
                if (body.success) {
                    alert("Approved")
                    navigate("/approver-dashboard/view-requests");

                }
                else { alert("Error") }
            })

    };

    const handleReturnClo = () => {
        fetch("http://localhost:3001/update-request",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    snumber: request.snumber,
                    advApproved: false,
                    cloApproved: false,
                    remark: in_remark,
                    step: 1,
                    status: request.status
                })
            })
            .then(response => response.json())
            .then(body => {
                if (body.success) {
                    alert("Returned with remarks");
                    navigate("/approver-dashboard/view-requests");
                }
                else { alert("Error") }
            })

    };

    const handleReturnAdv = () => {
        fetch("http://localhost:3001/update-request",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    snumber: request.snumber,
                    advApproved: false,
                    cloApproved: false,
                    remark: in_remark,
                    step: 1,
                    status: request.status
                })
            })
            .then(response => response.json())
            .then(body => {
                if (body.success) {
                    alert("Returned with remarks");
                    navigate("/approver-dashboard/view-requests");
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
                    {(() => {
                        if (localStorage.getItem("moreInfo") != null) {
                            let isClo = JSON.parse(localStorage.getItem("moreInfo")).cOfficer;

                            return ((isClo ? request.step == 2 : request.step == 1) ?
                                <div className="detail-buttons">
                                    <button onClick={isClo ? handleAcceptClo : handleAcceptAdv}>Accept</button>
                                    <input type="text" name="remark" id="remark" onChange={handleRemarkField} />
                                    <button onClick={isClo ? handleReturnClo : handleReturnAdv}>Return Submission</button>
                                </div> : <div></div>);
                        }
                    })()}
                </div>
            </div>
        </>
    )
}