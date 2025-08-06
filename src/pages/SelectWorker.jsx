
// import React from "react";
// import { Link } from "react-router-dom";

// const providers = [
//   {
//     id: 101,
//     name: "Ramesh",
//     category: "Electrician",
//     location: "Ameerpet",
//     rating: 4.8,
//     image: "/services/man.png",
//   },
//   {
//     id: 102,
//     name: "Suresh",
//     category: "Plumber",
//     location: "Madhapur",
//     rating: 4.6,
//     image: "/services/man.png",
//   },
//   {
//     id: 103,
//     name: "Mahesh",
//     category: "Carpenter",
//     location: "Banjara Hills",
//     rating: 4.7,
//     image: "/services/man.png",
//   },
// ];

// const SelectWorker = () => {
//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">
//       <h1 className="text-2xl font-bold mb-6 text-blue-700 text-center">
//         Available Service Providers
//       </h1>

//       {providers.length === 0 ? (
//         <p className="text-center text-gray-600">No providers available.</p>
//       ) : (
//         <div className="grid gap-6 md:grid-cols-3">
//           {providers.map((p) => (
//             <div
//               key={p.id}
//               className="bg-white rounded-lg shadow hover:shadow-lg overflow-hidden"
//             >
//               <div className="w-full h-48 flex items-center justify-center bg-gray-100">
//                 <img
//                   src={p.image}
//                   alt={p.name}
//                   className="h-full object-cover"
//                 />
//               </div>
//               <div className="p-4 text-center">
//                 <h2 className="text-lg font-semibold text-blue-600">{p.name}</h2>
//                 <p className="text-gray-600">Category: {p.category}</p>
//                 <p className="text-gray-600">Location: {p.location}</p>
//                 <p className="text-yellow-500">Rating: {p.rating} ⭐</p>
//                 {/* <Link
//                   to={`/providedetails/${p.id}`}
//                   className="mt-3 inline-block bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800"
//                 >
//                   View Details
//                 </Link> */}
//                 <button 
//   className="bg-blue-600 text-white px-3 py-1 rounded"
//   onClick={() => navigate(`/book-service?provider=${provider.id}`)}
// >
//   Book Now
// </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default SelectWorker;


import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

// Dummy providers list (replace with Firebase data later)
const allProviders = [
  { id: 1, name: "Ramesh", service: "Plumber", experience: "5 years", rating: 4.5 },
  { id: 2, name: "Suresh", service: "Plumber", experience: "3 years", rating: 4.2 },
  { id: 3, name: "Anitha", service: "Tutor", experience: "7 years", rating: 4.7 },
  { id: 4, name: "Kiran", service: "Electrician", experience: "4 years", rating: 4.4 },
];

const SelectWorker = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Get ?service=... from URL
  const queryParams = new URLSearchParams(location.search);
  const selectedService = queryParams.get("service");

  // Filter providers based on selected service
  const filteredProviders = allProviders.filter(
    (provider) => provider.service === selectedService
  );

  const handleBook = (providerId) => {
    navigate(`/book-service?provider=${providerId}`);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-green-600">
        Providers for {selectedService}
      </h1>

      {filteredProviders.length > 0 ? (
        <ul className="space-y-4">
          {filteredProviders.map((provider) => (
            <li key={provider.id} className="p-4 bg-white rounded shadow">
              <h2 className="text-xl font-semibold">{provider.name}</h2>
              <p className="text-gray-600">Service: {provider.service}</p>
              <p className="text-gray-600">Experience: {provider.experience}</p>
              <p className="text-gray-600">Rating: ⭐ {provider.rating}</p>
              <button
                onClick={() => handleBook(provider.id)}
                className="mt-3 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Book Now
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No providers available for this service.</p>
      )}
    </div>
  );
};

export default SelectWorker;
