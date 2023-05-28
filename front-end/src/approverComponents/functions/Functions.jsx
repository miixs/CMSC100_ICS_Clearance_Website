import React, { useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import { IconButton } from '@mui/material';
import './functions.css';

export default function Functions() {
    const [sortBy, setSortBy] = useState("Date");
    const [search, setSearch] = useState("");
    const [searchBy, setSearchBy] = useState("Search by");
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

    const handleSearchByClick = () => {
        if (searchBy === 'Name') {
            setSearchBy('Student number');
        } else {
            setSearchBy('Name');
        }
    };

    const handleSortByClick = () => {
        if (sortBy === 'Date') {
            setSortBy('Name');
        } else {
            setSortBy('Date');
        }
    };

    return (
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
                <IconButton onClick={handleSubmit}>
                    <FaSearch />
                </IconButton>
                <button onClick={handleSearchByClick}>{searchBy}</button>

            </div>

            <div className="filter-requests">
                <h1>Filter</h1>
            </div>
        </div >
    )
}
