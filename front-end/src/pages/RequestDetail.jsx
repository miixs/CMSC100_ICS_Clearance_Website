import { useParams, useLocation } from "react-router-dom";
import { useState } from "react";

import Sidebar from "../components/appr_sidebar/Sidebar";
import Navbar from "../components/navbar/Navbar";

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';

export default function RequestDetail() {
    let { name } = useParams();
    const location = useLocation();
    const request = location.state.request;
    console.log(location);

    const [open, setOpen] = useState(false);
    const [in_remark, setIn_remark] = useState("");

    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const handleAccept = () => {
        fetch("http://localhost:3001/update-request",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    stdNum: request.stdNum,
                    advApproved: request.advApproved,
                    cloApproved: true,
                    remark: in_remark,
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

    const writeRemark = () => {
        <>
            <Modal open={open} onClose={handleClose}>
                <Box>
                    <Typography id="modal-modal-title" variant="h6" component="h2">
                        Text in a modal
                    </Typography>
                    <Typography id="modal-modal-description" sx={{ mt: 2 }}>
                        Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
                    </Typography>
                </Box>
                <button onClick={handleReturn}> Send Remarks</button>
            </Modal>
        </>
    };

    const handleReturn = () => {
        fetch("http://localhost:3001/update-request",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    stdNum: request.stdNum,
                    advApproved: request.advApproved,
                    cloApproved: request.cloApproved,
                    remark: request.in_remark,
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

    return (
        <>
            <div className='home-user'>
                <Sidebar />
                <div className="homeContainer">
                    <Navbar />
                    <div className="detail">
                        <div className="detail-header">
                            {name}
                        </div>
                        <div className="detail-body">
                            Student number: {request.stdNum}<br />
                            Email: {request.email}<br />
                            Application submitted on: {request.date}<br />
                            Github Link:{request.githubLink}<br />
                            Adviser: {request.adviser}<br />
                            Remark/s: {request.remark}<br />
                        </div>
                        <div className="detail-buttons">
                            <button onClick={handleAccept}>Accept</button>
                            <button onClick={writeRemark}>Return Submission</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}