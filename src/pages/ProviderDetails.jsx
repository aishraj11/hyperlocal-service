import React from "react";
import { useParams } from "react-router-dom";

const ProviderDetails = () => {
  const { id } = useParams();

  // Dummy provider data
  const providers = [
    {
      id: 101,
      name: "Ramu",
      category: "Plumber",
      location: "Madhapur",
      rating: 4.5,
      experience: "5 years",
      price: "₹500 per hour",
      description: "Expert plumber with fast service.",
      image: "https://source.unsplash.com/400x300/?plumber,man",
    },
    {
      id: 102,
      name: "Suresh",
      category: "Plumber",
      location: "Kukatpally",
      rating: 4.2,
      experience: "4 years",
      price: "₹400 per hour",
      description: "Affordable and reliable plumbing services.",
      image: "https://source.unsplash.com/400x300/?plumber",
    },
    {
      id: 201,
      name: "Naresh",
      category: "Electrician",
      location: "Ameerpet",
      rating: 4.8,
      experience: "6 years",
      price: "₹600 per hour",
      description: "Certified electrician for homes & offices.",
      image: "https://source.unsplash.com/400x300/?electrician,man",
    },
    {
      id: 301,
      name: "Divya",
      category: "Tutor",
      location: "Hitech City",
      rating: 4.9,
      experience: "7 years",
      price: "₹300 per hour",
      description: "Math and Science tutor for school students.",
      image: "https://source.unsplash.com/400x300/?teacher,woman",
    },
    {
      id: 401,
      name: "Arun",
      category: "Carpenter",
      location: "Jubilee Hills",
      rating: 4.3,
      experience: "5 years",
      price: "₹450 per hour",
      description: "Custom furniture & repairs.",
      image: "https://source.unsplash.com/400x300/?carpenter,man",
    },
    {
      id: 501,
      name: "Lakshmi",
      category: "Painter",
      location: "Gachibowli",
      rating: 4.7,
      experience: "8 years",
      price: "₹550 per hour",
      description: "Professional wall painting & designs.",
      image: "https://source.unsplash.com/400x300/?painter,woman",
    },
  ];

  // Find selected provider
  const provider = providers.find((p) => p.id === Number(id));

  if (!provider) {
    return <p className="text-center py-10">Provider not found!</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded shadow overflow-hidden">
        <img
          src={provider.image}
          alt={provider.name}
          className="w-full h-60 object-cover"
        />
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-2 text-blue-700">
            {provider.name}
          </h1>
          <p className="text-gray-700 mb-1">Category: {provider.category}</p>
          <p className="text-gray-700 mb-1">Location: {provider.location}</p>
          <p className="text-yellow-500 font-semibold mb-3">
            Rating: {provider.rating} ⭐
          </p>
          <p className="mb-3">{provider.description}</p>
          <p className="text-green-600 font-semibold mb-1">
            Experience: {provider.experience}
          </p>
          <p className="text-green-600 font-semibold mb-4">
            Price: {provider.price}
          </p>
          <button className="bg-blue-700 text-white px-5 py-2 rounded hover:bg-blue-800 transition">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProviderDetails;
