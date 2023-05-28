import React, { useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import { IconButton } from '@mui/material';
import './functions.css';

export default function Functions() {
    const [search, setSearch] = useState("");
    const [searchBy, setSearchBy] = useState("");
    const [isOpen, setIsOpen] = useState(false);


    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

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

    const handleClick = () => {
        if (searchBy === 'Name') {
            setSearchBy('Student number');
        } else {
            setSearchBy('Name');
        }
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
                <button onClick={handleClick}>{searchBy}</button>

            </div>

            <div className="filter-requests">
                <h1>sort</h1>
            </div>
        </div >
    )
}
