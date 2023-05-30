import React, { useState, useEffect } from 'react';

function AdminRequests() {
  const [requests, setRequests] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Fetch requests from the server
    const fetchRequests = () => {
      fetch('http://localhost:3001/get-requests') // Assuming the API endpoint is '/api/requests'
        .then(response => response.json())
        .then(data => setRequests(data));
    };

    fetchRequests();
  }, []);

  const openModal = (request) => {
    setSelectedRequest(request);
  };

  const closeModal = () => {
    setSelectedRequest(null);
  };

  // const handleSearch = (event) => {
  //   const searchTerm = event.target.value;
  //   setSearchTerm(searchTerm);

  //   if (searchTerm === '') {
  //     setRequests([]);
  //   } else {
  //     const filteredRequests = data.filter((request) =>
  //       request.name.toLowerCase().includes(searchTerm.toLowerCase())
  //     );
  //     setRequests(filteredRequests);
  //   }
  // };

  return (
    <div className='admin-view-requests'>
      <div className="search-bar">
        {/* <input type="text" placeholder="Search by name" value={searchTerm} onChange={handleSearch} /> */}
      </div>

      <table className="student-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Student Number</th>
            <th>Email</th>
            <th>Details</th> {/* Add the "Details" button column */}
            {/* Add additional table headers */}
          </tr>
        </thead>
        <tbody>
          {requests
            .filter((request) => request.advApproved === true)
            .map((request) => (
              <tr key={request.id}>
                <td>{request.name}</td>
                <td>{request.stdNum}</td>
                <td>{request.email}</td>
                <td>
                  <button onClick={() => openModal(request)}>Details</button>
                </td> {/* Add the "Details" button */}
                {/* Add additional table cells */}
              </tr>
            ))}
        </tbody>
      </table>

      {selectedRequest && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Student Details</h2>
            <div className="details-container">
              <div>
                <span className="label">Name:</span>
                <span className="value">{selectedRequest.name}</span>
              </div>
              <div>
                <span className="label">Student Number:</span>
                <span className="value">{selectedRequest.stdNum}</span>
              </div>
              <div>
                <span className="label">Github Link:</span>
                <span className="value">{selectedRequest.githubLink}</span>
              </div>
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
