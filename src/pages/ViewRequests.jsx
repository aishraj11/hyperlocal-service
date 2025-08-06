import React from 'react';

const requests = [
  { id: 1, service: 'Plumber', date: '2025-07-14', status: 'Pending' },
  { id: 2, service: 'Electrician', date: '2025-07-13', status: 'Completed' },
];

const ViewRequests = () => {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-4 text-blue-700">My Service Requests</h1>
      <div className="space-y-3">
        {requests.map((req) => (
          <div key={req.id} className="bg-white p-4 rounded shadow hover:shadow-md">
            <h2 className="font-semibold text-blue-600">{req.service}</h2>
            <p className="text-gray-600">Date: {req.date}</p>
            <p className={`font-semibold ${req.status === 'Completed' ? 'text-green-600' : 'text-yellow-600'}`}>
              Status: {req.status}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ViewRequests;
