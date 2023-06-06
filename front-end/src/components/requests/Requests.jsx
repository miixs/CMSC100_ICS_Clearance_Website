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
    // const [approverName, setApproverName] = useState("");
    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 100 }, (_, index) => currentYear - 50 + index);
    const initials = Array.from("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ");
    const steps = [1, 2];
    const statuses = ["Open", "Pending"];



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

                        let array = [];
                        switch (filterBy) {
                            case 'date':
                                array = years;
                                break;

                            case 'adviser':
                                array = initials;
                                break;

                            case 'step':
                                array = steps;
                                break;

                            case 'status':
                                array = statuses;
                                break;

                            default:
                                return null;
                        }
                        return <div className={`filter-by-${filterBy}`}>
                            <select value={filterByValue} onChange={handleFilterByValue}>
                                <option key={"none"} value={""}>Select {filterBy}</option>
                                {array.map((element) => (
                                    <option key={element} value={element}>
                                        {element}
                                    </option>
                                ))}
                            </select>
                        </div>;

                    })()}
                </div>
            </div >

            <div className="requests">
                {(() => {
                    let additional_bool = true;
                    let name = "";
                    let isClo = JSON.parse(localStorage.getItem("moreInfo")).cOfficer;

                    return requests.map((request, index) => {
                        // console.log(typeof (request.adviser));
                        // async function getApproverName() {
                        //     try {
                        //         await fetch(`http://localhost:3001//find-approver-by-id?id=${request.adviser}`)
                        //             .then(response => response.json())
                        //             .then(body => {
                        //                 setApproverName(body)
                        //             });
                        //     }
                        //     catch (err) {
                        //         return ('Error', err);
                        //     }
                        // };

                        // let approverName = getApproverName();
                        name = `${request.fname} ${request.mname} ${request.lname}`;
                        // console.log(name);
                        // console.log(approverName);
                        switch (filterBy) {
                            case 'date':
                                additional_bool = request.date.includes(`${filterByValue}-`);
                                break;

                            case 'adviser':
                                additional_bool = request.adviser.startsWith(`${filterByValue.toUpperCase()}`);
                                break;

                            case 'step':
                                additional_bool = request.step == `${filterByValue}`;
                                break;

                            case 'status':
                                additional_bool = request.status == `${filterByValue}`;
                                break;

                            default:
                                additional_bool = true;
                        }

                        return ((searchBy === "Student number") ?
                            (search.test(request.snumber) && additional_bool && (isClo ? true : request.step == 1) ?
                                <div key={index} className="list-tile">
                                    <div className="leading">
                                        <FaUserAlt color="#006989" size="30px" />
                                    </div>
                                    <div className="content">
                                        <div className="title">{name}</div>
                                        <div className="subtitle">{request.date}</div>
                                    </div>
                                    <div className="trailing">
                                        {<Link to={name} state={{ request: request }}><IconButton><CgNotes color="#006989" size="30px" /></IconButton></Link>}
                                    </div>
                                </div> :
                                <div></div>) :
                            (search.test(name) && additional_bool && (isClo ? true : request.step == 1) ?
                                <div key={index} className="list-tile">
                                    <div className="leading">
                                        <FaUserAlt color="#006989" size="30px" />
                                    </div>
                                    <div className="content">
                                        <div className="title">{name}</div>
                                        <div className="subtitle">{request.date}</div>
                                    </div>
                                    <div className="trailing">
                                        {<Link to={name} state={{ request: request }}><IconButton><CgNotes color="#006989" size="30px" /></IconButton></Link>}
                                    </div>
                                </div> : <div></div>
                            ));
                    });
                })()}
            </div>

        </div >
    );
}
