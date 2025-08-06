import React from 'react';
import { useParams, Link } from 'react-router-dom';

const ServiceDetails = () => {
  const { id } = useParams(); // category id

  // Dummy data: categories & providers
  const categories = {
    1: 'Plumber',
    2: 'Electrician',
    3: 'Tutor',
    4: 'Carpenter',
    5: 'Painter',
  };

  const providers = [
    { id: 101, name: 'Ramu', categoryId: 1, location: 'Madhapur', rating: 4.5, image: 'https://source.unsplash.com/200x200/?plumber,man' },
    { id: 102, name: 'Suresh', categoryId: 1, location: 'Kukatpally', rating: 4.2, image: 'https://source.unsplash.com/200x200/?plumber' },
    { id: 201, name: 'Naresh', categoryId: 2, location: 'Ameerpet', rating: 4.8, image: 'https://source.unsplash.com/200x200/?electrician,man' },
    { id: 202, name: 'Mahesh', categoryId: 2, location: 'Banjara Hills', rating: 4.6, image: 'https://source.unsplash.com/200x200/?electrician' },
    { id: 301, name: 'Divya', categoryId: 3, location: 'Hitech City', rating: 4.9, image: 'https://source.unsplash.com/200x200/?teacher,woman' },
    { id: 401, name: 'Arun', categoryId: 4, location: 'Jubilee Hills', rating: 4.3, image: 'https://source.unsplash.com/200x200/?carpenter,man' },
    { id: 501, name: 'Lakshmi', categoryId: 5, location: 'Gachibowli', rating: 4.7, image: 'https://source.unsplash.com/200x200/?painter,woman' },
  ];

  // Filter providers by categoryId
  const filteredProviders = providers.filter(p => p.categoryId === Number(id));

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-blue-700 text-center">
          {categories[id]} Providers
        </h1>
        {filteredProviders.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredProviders.map(provider => (
              <Link 
                key={provider.id}
                to={`/provider/${provider.id}`}
                className="bg-white rounded shadow hover:shadow-lg transform hover:-translate-y-1 transition"
              >
                <img 
                  src={provider.image} 
                  alt={provider.name} 
                  className="w-full h-40 object-cover rounded-t"
                />
                <div className="p-4">
                  <h2 className="text-xl font-semibold">{provider.name}</h2>
                  <p className="text-gray-600">{provider.location}</p>
                  <p className="text-yellow-500 font-semibold">Rating: {provider.rating} ⭐</p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-600">No providers found in this category.</p>
        )}
      </div>
    </div>
  );
};

export default ServiceDetails;
