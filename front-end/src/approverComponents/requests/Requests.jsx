import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import './requests.css';
import { FaUserAlt } from 'react-icons/fa';
import { CgNotes } from 'react-icons/cg';

export default function Requests() {
    const [requests, setRequests] = useState([]);

    useEffect(() => {
        fetch('http://localhost:3001/get-requests')
            .then(response => response.json())
            .then(body => {
                setRequests(body)
            })
    }, [])

    return (
        <div className="requests">
            <ul>
                {
                    requests.map((request, index) =>
                        <div key={index} className="list-tile">
                            <div className="leading">
                                <FaUserAlt color="#006989" size="30px" />
                            </div>
                            <div className="content">
                                <div className="title">{request.name}</div>
                                <div className="subtitle">{request.githubLink}</div>
                            </div>
                            <div className="trailing">
                                {<CgNotes color="#006989" size="30px" />}
                            </div>
                        </div>
                    )
                }
            </ul>
        </div>
    );
}
