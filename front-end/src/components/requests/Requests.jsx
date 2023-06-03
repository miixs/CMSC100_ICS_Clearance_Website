import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaUserAlt } from 'react-icons/fa';
import { CgNotes } from 'react-icons/cg';
import { BsArrowDownUp } from 'react-icons/bs';
import { IconButton } from "@mui/material";
import './requests.css';

export default function Requests() {
    const [requests, setRequests] = useState([]);
    const [sortBy, setSortBy] = useState("Name");
    const [search, setSearch] = useState(new RegExp(""));
    const [searchBy, setSearchBy] = useState("Name");
    const [filterBy, setFilterBy] = useState("");
    const [filterByValue, setFilterByValue] = useState("");
    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 100 }, (_, index) => currentYear - 50 + index);
    const steps = Array.from({ length: 6 }, (_, index) => index + 1);
    const initials = Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
    const statuses = ["Approved", "Rejected", "Pending"];


    useEffect(() => {
        fetch('http://localhost:3001/get-requests')
            .then(response => response.json())
            .then(body => {
                setRequests(body)
            });
    }, []);

    useEffect(() => {
        handleSort(requests);
    }, [sortBy]);

    const getSearchInput = (e) => {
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
        const sortedList = [...requests].sort((a, b) => a.fname.localeCompare(b.fname));
        setRequests(sortedList);
    };

    const handleReverseList = () => {
        const reversed = [...requests].reverse();
        setRequests(reversed);
    };

    const handleSearchByClick = () => {
        if (searchBy === 'Name') {
            setSearchBy('Student number');
        } else {
            setSearchBy('Name');
        }
    };

    const handleFilterBy = (e) => {
        setFilterBy(e.target.value);
    };

    const handleFilterByValue = (e) => {
        setFilterByValue(e.target.value);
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
                        <IconButton onClick={handleReverseList}><BsArrowDownUp color="#006989" size="30px" /></IconButton>
                    </div>

                </div>

                <div className="search-requests">
                    <input type="text" fname="snumber" id="snumber" onChange={getSearchInput}></input>
                    <button onClick={handleSearchByClick}>{searchBy}</button>
                </div>

                <div className="filter-requests">
                    <h1>Filter: </h1>
                    <div className="filter-by">
                        <select value={filterBy} onChange={handleFilterBy}>
                            <option value="">No Filter</option>
                            <option value="date">Date</option>
                            <option value="adviser">Adviser</option>
                            <option value="step">Step</option>
                            <option value="status">Status</option>
                        </select>
                    </div>

                    {(() => {
                        switch (filterBy) {
                            case 'date':
                                return <div className="filter-by-date">
                                    <select value={filterByValue} onChange={handleFilterByValue}>
                                        <option key={"none"} value={""}>Select year</option>
                                        {years.map((year) => (
                                            <option key={year} value={year}>
                                                {year}
                                            </option>
                                        ))}
                                    </select>
                                </div>;
                            case 'adviser':
                                return <div className="filter-by-adviser">
                                    <select value={filterByValue} onChange={handleFilterByValue}>
                                        <option key={"none"} value={""}>Select initial</option>
                                        {initials.map((initial) => (
                                            <option key={initial} value={initial}>
                                                {initial}
                                            </option>
                                        ))}
                                    </select>
                                </div>;

                            case 'step':
                                return <div className="filter-by-step">
                                    <select value={filterByValue} onChange={handleFilterByValue}>
                                        <option key={"none"} value={""}>Select step</option>
                                        {steps.map((step) => (
                                            <option key={step} value={step}>
                                                {step}
                                            </option>
                                        ))}
                                    </select>
                                </div>;
                            case 'status':
                                return <div className="filter-by-status">
                                    <select value={filterByValue} onChange={handleFilterByValue}>
                                        <option key={"none"} value={""}>Select status</option>
                                        {statuses.map((status) => (
                                            <option key={status} value={status}>
                                                {status}
                                            </option>
                                        ))}
                                    </select>
                                </div>;
                            default:
                                return null;
                        }
                    })()}

                </div>
            </div >

            {(() => {
                switch (filterBy) {
                    case 'date':
                        return <div className="requests">
                            {
                                requests.map((request, index) =>
                                    (searchBy === "Student number") ?
                                        (search.test(request.snumber) && request.date.includes(`${filterByValue}-`) ?
                                            <div key={index} className="list-tile">
                                                <div className="leading">
                                                    <FaUserAlt color="#006989" size="30px" />
                                                </div>
                                                <div className="content">
                                                    <div className="title">{request.fname + " " + request.mname + " " + request.lname}</div>
                                                    <div className="subtitle">{request.date}</div>
                                                </div>
                                                <div className="trailing">
                                                    {<Link to={`${request.fname} ${request.mname} ${request.lname}`} state={{ request: request }}><IconButton><CgNotes color="#006989" size="30px" /></IconButton></Link>}
                                                </div>
                                            </div> :
                                            <div></div>) :
                                        (search.test(`${request.fname} ${request.mname} ${request.lname}`) && request.date.includes(`${filterByValue}-`) ?
                                            <div key={index} className="list-tile">
                                                <div className="leading">
                                                    <FaUserAlt color="#006989" size="30px" />
                                                </div>
                                                <div className="content">
                                                    <div className="title">{request.fname + " " + request.mname + " " + request.lname}</div>
                                                    <div className="subtitle">{request.date}</div>
                                                </div>
                                                <div className="trailing">
                                                    {<Link to={`${request.fname} ${request.mname} ${request.lname}`} state={{ request: request }}><IconButton><CgNotes color="#006989" size="30px" /></IconButton></Link>}
                                                </div>
                                            </div> : <div></div>
                                        )
                                )
                            }

                        </div >
                    case 'adviser':
                        return <div className="requests">
                            {
                                requests.map((request, index) =>
                                    (searchBy === "Student number") ?
                                        (search.test(request.snumber) && request.adviser.toUpperCase().startsWith(`${filterByValue}`) ?
                                            <div key={index} className="list-tile">
                                                <div className="leading">
                                                    <FaUserAlt color="#006989" size="30px" />
                                                </div>
                                                <div className="content">
                                                    <div className="title">{request.fname + " " + request.mname + " " + request.lname}</div>
                                                    <div className="subtitle">{request.date}</div>
                                                </div>
                                                <div className="trailing">
                                                    {<Link to={`${request.fname} ${request.mname} ${request.lname}`} state={{ request: request }}><IconButton><CgNotes color="#006989" size="30px" /></IconButton></Link>}
                                                </div>
                                            </div> :
                                            <div></div>) :
                                        (search.test(`${request.fname} ${request.mname} ${request.lname}`) && request.adviser.toUpperCase().startsWith(`${filterByValue}`) ?
                                            <div key={index} className="list-tile">
                                                <div className="leading">
                                                    <FaUserAlt color="#006989" size="30px" />
                                                </div>
                                                <div className="content">
                                                    <div className="title">{request.fname + " " + request.mname + " " + request.lname}</div>
                                                    <div className="subtitle">{request.date}</div>
                                                </div>
                                                <div className="trailing">
                                                    {<Link to={`${request.fname} ${request.mname} ${request.lname}`} state={{ request: request }}><IconButton><CgNotes color="#006989" size="30px" /></IconButton></Link>}
                                                </div>
                                            </div> : <div></div>
                                        )
                                )
                            }

                        </div >

                    case 'step':
                        return <div className="requests">
                            {
                                requests.map((request, index) =>
                                    (searchBy === "Student number") ?
                                        (search.test(request.snumber) && request.step == `${filterByValue}` ?
                                            <div key={index} className="list-tile">
                                                <div className="leading">
                                                    <FaUserAlt color="#006989" size="30px" />
                                                </div>
                                                <div className="content">
                                                    <div className="title">{request.fname + " " + request.mname + " " + request.lname}</div>
                                                    <div className="subtitle">{request.date}</div>
                                                </div>
                                                <div className="trailing">
                                                    {<Link to={`${request.fname} ${request.mname} ${request.lname}`} state={{ request: request }}><IconButton><CgNotes color="#006989" size="30px" /></IconButton></Link>}
                                                </div>
                                            </div> :
                                            <div></div>) :
                                        (search.test(`${request.fname} ${request.mname} ${request.lname}`) && request.step == `${filterByValue}` ?
                                            <div key={index} className="list-tile">
                                                <div className="leading">
                                                    <FaUserAlt color="#006989" size="30px" />
                                                </div>
                                                <div className="content">
                                                    <div className="title">{request.fname + " " + request.mname + " " + request.lname}</div>
                                                    <div className="subtitle">{request.date}</div>
                                                </div>
                                                <div className="trailing">
                                                    {<Link to={`${request.fname} ${request.mname} ${request.lname}`} state={{ request: request }}><IconButton><CgNotes color="#006989" size="30px" /></IconButton></Link>}
                                                </div>
                                            </div> : <div></div>
                                        )
                                )
                            }

                        </div >
                    case 'status':
                        return <div className="requests">
                            {
                                requests.map((request, index) =>
                                    (searchBy === "Student number") ?
                                        (search.test(request.snumber) && request.status == `${filterByValue}` ?
                                            <div key={index} className="list-tile">
                                                <div className="leading">
                                                    <FaUserAlt color="#006989" size="30px" />
                                                </div>
                                                <div className="content">
                                                    <div className="title">{request.fname + " " + request.mname + " " + request.lname}</div>
                                                    <div className="subtitle">{request.date}</div>
                                                </div>
                                                <div className="trailing">
                                                    {<Link to={`${request.fname} ${request.mname} ${request.lname}`} state={{ request: request }}><IconButton><CgNotes color="#006989" size="30px" /></IconButton></Link>}
                                                </div>
                                            </div> :
                                            <div></div>) :
                                        (search.test(`${request.fname} ${request.mname} ${request.lname}`) && request.status == `${filterByValue}` ?
                                            <div key={index} className="list-tile">
                                                <div className="leading">
                                                    <FaUserAlt color="#006989" size="30px" />
                                                </div>
                                                <div className="content">
                                                    <div className="title">{request.fname + " " + request.mname + " " + request.lname}</div>
                                                    <div className="subtitle">{request.date}</div>
                                                </div>
                                                <div className="trailing">
                                                    {<Link to={`${request.fname} ${request.mname} ${request.lname}`} state={{ request: request }}><IconButton><CgNotes color="#006989" size="30px" /></IconButton></Link>}
                                                </div>
                                            </div> : <div></div>
                                        )
                                )
                            }

                        </div >
                    default:
                        return <div className="requests">
                            {
                                requests.map((request, index) =>
                                    (searchBy === "Student number") ?
                                        (search.test(request.snumber) ?
                                            <div key={index} className="list-tile">
                                                <div className="leading">
                                                    <FaUserAlt color="#006989" size="30px" />
                                                </div>
                                                <div className="content">
                                                    <div className="title">{request.fname + " " + request.mname + " " + request.lname}</div>
                                                    <div className="subtitle">{request.date}</div>
                                                </div>
                                                <div className="trailing">
                                                    {<Link to={`${request.fname} ${request.mname} ${request.lname}`} state={{ request: request }}><IconButton><CgNotes color="#006989" size="30px" /></IconButton></Link>}
                                                </div>
                                            </div> :
                                            <div></div>) :
                                        (search.test(`${request.fname} ${request.mname} ${request.lname}`) ?
                                            <div key={index} className="list-tile">
                                                <div className="leading">
                                                    <FaUserAlt color="#006989" size="30px" />
                                                </div>
                                                <div className="content">
                                                    <div className="title">{request.fname + " " + request.mname + " " + request.lname}</div>
                                                    <div className="subtitle">{request.date}</div>
                                                </div>
                                                <div className="trailing">
                                                    {<Link to={`${request.fname} ${request.mname} ${request.lname}`} state={{ request: request }}><IconButton><CgNotes color="#006989" size="30px" /></IconButton></Link>}
                                                </div>
                                            </div> : <div></div>
                                        )
                                )
                            }

                        </div >;
                }
            })()}
        </div >

    );
}
