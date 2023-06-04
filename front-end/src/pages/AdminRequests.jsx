import React, { useState, useEffect } from 'react';
import './pages.css'

function StudentDetail({ label, value }) {
  return (
    <div>
      <span className="label">{label}:</span>
      <span className="value">{value}</span>
    </div>
  );
}

function AdminRequests() {
  const [requests, setRequests] = useState([]);
  const [filteredRequests, setFilteredRequests] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState('');

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleSearchClick = () => {
    if (searchTerm === '') {
      setFilteredRequests([]);
    } else {
      const filteredRequests = requests.filter((request) =>
        request.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredRequests(filteredRequests);
    }
  };

  const sortRequests = (option) => {
    let sortedRequests = [...requests];
    if (option === 'name') {
      sortedRequests.sort((a, b) => a.name.localeCompare(b.name));
    } else if (option === 'studentNumber') {
      sortedRequests.sort((a, b) => a.stdNum.localeCompare(b.stdNum));
    } else if (option === 'status') {
      sortedRequests.sort((a, b) => a.status.localeCompare(b.status));
    }
    setFilteredRequests(sortedRequests);
  };

  const handleSort = (event) => {
    const selectedOption = event.target.value;
    setSortOption(selectedOption);

    if (filteredRequests.length > 0) {
      sortRequests(selectedOption);
    }
  };

  const fetchRequests = () => {
    fetch('http://localhost:3001/get-requests')
      .then((response) => response.json())
      .then((data) => {
        setRequests(data);
        setFilteredRequests(data);
      });
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const openModal = (request) => {
    setSelectedRequest(request);
  };

  const closeModal = () => {
    setSelectedRequest(null);
  };

  return (
    <div className="admin-view-requests">
      <div className="search-bar">
        <input type="text" placeholder="Search by name" value={searchTerm} onChange={handleSearch} />
        <select value={sortOption} onChange={handleSort}>
          <option value="">Sort By</option>
          <option value="name">Name</option>
          <option value="studentNumber">Student Number</option>
          <option value="status">Status</option>
        </select>
        <button onClick={handleSearchClick}>Search</button>
      </div>


    
      <table className="student-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Student Number</th>
            <th>Status</th>
            <th>Details</th>
          </tr>
        </thead>
        <tbody>
          {filteredRequests.length === 0 ? (
            <tr>
              <td colSpan="4">No entries found</td>
            </tr>
          ) : (
            filteredRequests.map((request) => (
              <tr key={request.id}>
                <td>{request.name}</td>
                <td>{request.stdNum}</td>
                <td>{request.status}</td>
                <td>
                  <button onClick={() => openModal(request)}>Details</button>
                </td>
              </tr>
            ))
          )}

        </tbody>
      </table>

      {selectedRequest && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Student Details</h2>
            <div className="details-container">
              <StudentDetail label="Name" value={selectedRequest && selectedRequest.name} />
              <StudentDetail label="Student Number" value={selectedRequest && selectedRequest.stdNum} />
              <StudentDetail label="Github Link" value={selectedRequest && selectedRequest.githubLink} />
              {/* Add additional details */}
            </div>
            <button className="close" onClick={closeModal}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminRequests;
