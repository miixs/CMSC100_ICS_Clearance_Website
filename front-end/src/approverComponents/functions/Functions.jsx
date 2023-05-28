import React, { useState } from 'react'
import './functions.css'


export default function Functions() {
    const sortByDate = () => {

    };

    const sortByName = () => {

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
                <h1>sort</h1>
            </div>

            <div className="filter-requests">
                <h1>sort</h1>
            </div>
        </div>
    )
}
