import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaUserAlt } from 'react-icons/fa';
import { CgNotes } from 'react-icons/cg';
import { IconButton } from "@mui/material";
import './requests.css';

export default function Requests() {
    const [requests, setRequests] = useState([]);
    const [sortBy, setSortBy] = useState("Name");
    const [search, setSearch] = useState(new RegExp(""));
    const [searchBy, setSearchBy] = useState("Name");

    useEffect(() => {
        fetch('http://localhost:3001/get-requests')
            .then(response => response.json())
            .then(body => {
                setRequests(body)
            })
    }, []);

    useEffect(() => {
        handleSort(requests);
    }, [sortBy])

    const getSearchInput = (e) => {
        let regex = new RegExp(e.target.value, "i");
        console.log(regex.test("Sarah Williams"));
        setSearch(new RegExp(e.target.value, "i"));
    };

    const handleSortByClick = () => {
        if (sortBy === 'Date') {
            setSortBy('Name');
        } else {
            setSortBy('Date');
        }
    };

    const handleSort = (requests) => {
        (sortBy === 'Date') ? sortByDate(requests) : sortByName(requests);
    };

    const sortByDate = (requests) => {
        const sortedList = [...requests].sort((a, b) => a.date.localeCompare(b.date));
        setRequests(sortedList);

    };

    const sortByName = (requests) => {
        const sortedList = [...requests].sort((a, b) => a.name.localeCompare(b.name));
        setRequests(sortedList);
    };

    const handleSearchByClick = () => {
        if (searchBy === 'Name') {
            setSearchBy('Student number');
        } else {
            setSearchBy('Name');
        }
    };

    return (
        <div className="approver-page-body">
            <div className='header'>
                <h1>Student Requests</h1>
            </div>

            <div className='functions'>
                <div className="sort-requests">
                    <div className="sort-by">
                        <h1>Sort by: </h1>
                    </div>
                    <div className='sort-buttons'>
                        <button onClick={handleSortByClick}>{sortBy}</button>

                    </div>

                </div>

                <div className="search-requests">
                    <input type="text" name="stdNum" id="stdNum" onChange={getSearchInput}></input>
                    <button onClick={handleSearchByClick}>{searchBy}</button>
                </div>

                <div className="filter-requests">
                    <h1>Filter</h1>
                </div>
            </div >

            <div className="requests">
                <ul>
                    {
                        requests.map((request, index) =>
                            (searchBy === "Student number") ?
                                (search.test(request.stdNum)?
                                    <div key={index} className="list-tile">
                                        <div className="leading">
                                            <FaUserAlt color="#006989" size="30px" />
                                        </div>
                                        <div className="content">
                                            <div className="title">{request.name}</div>
                                            <div className="subtitle">{request.date}</div>
                                        </div>
                                        <div className="trailing">
                                            {<Link to={`/view-requests/${request.stdNum}`}><IconButton><CgNotes color="#006989" size="30px" /></IconButton></Link>}
                                        </div>
                                    </div> :
                                    <div></div>) :
                                (search.test(request.name)?
                                    <div key={index} className="list-tile">
                                        <div className="leading">
                                            <FaUserAlt color="#006989" size="30px" />
                                        </div>
                                        <div className="content">
                                            <div className="title">{request.name}</div>
                                            <div className="subtitle">{request.date}</div>
                                        </div>
                                        <div className="trailing">
                                            {<Link to={`/view-requests/${request.name}`}><IconButton><CgNotes color="#006989" size="30px" /></IconButton></Link>}
                                        </div>
                                    </div> : <div></div>)
                        )
                    }
                </ul>
            </div>
        </div>

    );
}
