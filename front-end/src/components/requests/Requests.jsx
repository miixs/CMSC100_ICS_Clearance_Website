import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaUserAlt } from 'react-icons/fa';
import { FaSearch } from 'react-icons/fa';
import { CgNotes } from 'react-icons/cg';
import { IconButton } from '@mui/material';
import './requests.css';

export default function Requests() {
    const [requests, setRequests] = useState([]);
    const [sortBy, setSortBy] = useState("Name");
    const [search, setSearch] = useState("");
    const [searchBy, setSearchBy] = useState("Search by");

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
        setSearch(e.target.value);
    };

    const handleSortByClick = () => {
        if (sortBy === 'Date') {
            setSortBy('Name');
        } else {
            setSortBy('Date');
        }
    };

    const handleSort = (requests) => {
        (sortBy == 'Date') ? sortByDate(requests) : sortByName(requests);
    };

    const sortByDate = (requests) => {
        console.log('date', requests);
        const sortedList = [...requests].sort((a, b) => a.date.localeCompare(b.date));
        setRequests(sortedList);

    };

    const sortByName = (requests) => {
        console.log('name', requests);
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

    const handleSearch = () => {
        console.log(search);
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
                    <input type="text" onChange={getSearchInput}></input>
                    <IconButton onClick={handleSearch}>
                        <FaSearch />
                    </IconButton>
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
                            <div key={index} className="list-tile">
                                <div className="leading">
                                    <FaUserAlt color="#006989" size="30px" />
                                </div>
                                <div className="content">
                                    <div className="title">{request.name}</div>
                                    <div className="subtitle">{request.date}</div>
                                </div>
                                <div className="trailing">
                                    {<CgNotes color="#006989" size="30px" />}
                                </div>
                            </div>
                        )
                    }
                </ul>
            </div>
        </div>

    );
}
