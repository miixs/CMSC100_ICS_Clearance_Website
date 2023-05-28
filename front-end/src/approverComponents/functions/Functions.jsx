import React, { useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import { IconButton } from '@mui/material';
import './functions.css';

export default function Functions() {
    const [search, setSearch] = useState("");

    const sortByDate = () => {

    };

    const sortByName = () => {

    };

    const getSearchInput = (e) => {
        setSearch(e.target.value);
    };

    const handleSubmit = () => {
        console.log(search);
    };

    return (
        <div className='functions'>
            <div className="sort-requests">
                <div className="sort-by">
                    <h1>Sort by: </h1>
                </div>
                <div className='sort-buttons'>
                    <button className="sort-button" onClick={sortByDate}>Date</button>
                    <button className="sort-button" onClick={sortByName}>Name</button>
                </div>

            </div>

            <div className="search-requests">
                <input type="text" onChange={getSearchInput}></input>
                <IconButton onClick={handleSubmit}>
                    <FaSearch />
                </IconButton>
            </div>

            <div className="filter-requests">
                <h1>sort</h1>
            </div>
        </div >
    )
}
