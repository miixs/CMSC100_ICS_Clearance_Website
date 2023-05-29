import { useParams, useLocation } from "react-router-dom";

import Sidebar from "../components/appr_sidebar/Sidebar";
import Navbar from "../components/navbar/Navbar";

export default function RequestDetail() {
    let { name } = useParams();
    const location = useLocation();
    const request = location.state.request;
    console.log(location);

    const handleAccept = (request) => {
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
        console.log("return");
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
                            <button onClick={handleAccept(request)}>Accept</button>
                            <button onClick={handleReturn}>Return Submission</button>
                        </div>
                    </div>
                </div>
            </div>

            {/* <h1>{code}</h1>
            <p>Detail page for {code}</p>
            <ul className="subject-details">
                <li>Code: {code}</li>
                <li>Title: {subject.title}</li>
                <li>Description: {subject.desc}</li>
                <li>Units: {subject.units}</li>
                <li>Sem offered: {subject.sem_offered}</li>
            </ul> */}
        </>
    )
}