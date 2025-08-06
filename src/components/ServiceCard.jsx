import React from 'react';

const ServiceCard = ({ service }) => {
  return (
    <div className="bg-white rounded shadow p-5 hover:shadow-md transition">
      <h2 className="text-xl font-semibold mb-2 text-blue-700">{service.name}</h2>
      <p className="text-gray-700 mb-1">Category: {service.category}</p>
      <p className="text-gray-700 mb-1">Location: {service.location}</p>
      <p className="text-yellow-500 font-semibold">Rating: {service.rating} ⭐</p>
      <button className="mt-3 bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800 transition">
        View Details
      </button>
    </div>
  );
};

export default ServiceCard;
