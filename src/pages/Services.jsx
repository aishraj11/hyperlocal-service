import React from 'react';
import { Link } from 'react-router-dom';

const Services = () => {
  const categories = [
    { id: 1, name: 'Plumber', image: '/services/plumber.jpg' },
    { id: 2, name: 'Electrician', image: '/services/electrician.jpg' },
    { id: 3, name: 'Phone Repair', image: '/services/phonerepair.jpg' },
    { id: 4, name: 'Carpenter', image: '/services/carpenter.jpg' },
    { id: 5, name: 'Painter', image: '/services/painter.jpg' },
    { id: 6, name: 'Fridge Repair', image: '/services/fridgerepair.jpg' },
    { id: 7, name: 'Tech Repair', image: '/services/techrepair.jpg' },
    { id: 8, name: 'Washing Machine Repair', image: '/services/washingmachinerepair.jpg' },
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold mb-8 text-center text-blue-700">
          Explore Our Services
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {categories.map(category => (
            <Link
              to={`/services/${category.id}`}
              key={category.id}
              className="bg-white rounded shadow hover:shadow-lg transform hover:-translate-y-1 transition overflow-hidden"
            >
              <div className="w-full h-48 flex items-center justify-center bg-gray-50">
                <img
                  src={category.image}
                  alt={category.name}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="p-4 text-center">
                <h2 className="text-xl font-semibold">{category.name}</h2>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
