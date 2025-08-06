// import React, { useState } from "react";

// const services = [
//   { id: 1, name: "Plumber", type: "Home", rating: 4.5, location: "Bhimavaram" },
//   { id: 2, name: "Electrician", type: "Home", rating: 4.2, location: "Eluru" },
//   { id: 3, name: "Yoga Instructor", type: "Fitness", rating: 4.8, location: "Bhimavaram" },
//   { id: 4, name: "Gardener", type: "Home", rating: 4.0, location: "Vijayawada" },
//   { id: 5, name: "Tutor", type: "Education", rating: 4.7, location: "Bhimavaram" },
// ];

// const ServiceSearch = () => {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [filterType, setFilterType] = useState("");
//   const [filterLocation, setFilterLocation] = useState("");

//   const filteredServices = services.filter((service) => {
//     const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesType = filterType ? service.type === filterType : true;
//     const matchesLocation = filterLocation ? service.location === filterLocation : true;
//     return matchesSearch && matchesType && matchesLocation;
//   });

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">
//       <h1 className="text-3xl font-bold mb-6 text-green-600">Find Local Services</h1>

//       {/* Search + Filters */}
//       <div className="flex flex-wrap gap-4 mb-6">
//         <input
//           type="text"
//           placeholder="Search service..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="border px-4 py-2 rounded w-full sm:w-1/3"
//         />

//         <select
//           value={filterType}
//           onChange={(e) => setFilterType(e.target.value)}
//           className="border px-4 py-2 rounded"
//         >
//           <option value="">All Types</option>
//           <option value="Home">Home</option>
//           <option value="Fitness">Fitness</option>
//           <option value="Education">Education</option>
//         </select>

//         <select
//           value={filterLocation}
//           onChange={(e) => setFilterLocation(e.target.value)}
//           className="border px-4 py-2 rounded"
//         >
//           <option value="">All Locations</option>
//           <option value="Bhimavaram">Bhimavaram</option>
//           <option value="Eluru">Eluru</option>
//           <option value="Vijayawada">Vijayawada</option>
//         </select>
//       </div>

//       {/* Results */}
//       {filteredServices.length > 0 ? (
//         <ul className="space-y-4">
//           {filteredServices.map((service) => (
//             <li
//               key={service.id}
//               className="p-4 bg-white rounded shadow hover:shadow-md transition"
//             >
//               <h2 className="text-xl font-semibold">{service.name}</h2>
//               <p className="text-gray-600">Type: {service.type}</p>
//               <p className="text-gray-600">Rating: ⭐ {service.rating}</p>
//               <p className="text-gray-600">Location: {service.location}</p>
//             </li>
//           ))}
//         </ul>
//       ) : (
//         <p className="text-gray-500">No services found.</p>
//       )}
//     </div>
//   );
// };

// export default ServiceSearch;


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const services = [
  { id: 1, name: "Plumber", type: "Home", rating: 4.5, location: "Bhimavaram" },
  { id: 2, name: "Electrician", type: "Home", rating: 4.2, location: "Eluru" },
  { id: 3, name: "Yoga Instructor", type: "Fitness", rating: 4.8, location: "Bhimavaram" },
  { id: 4, name: "Gardener", type: "Home", rating: 4.0, location: "Vijayawada" },
  { id: 5, name: "Tutor", type: "Education", rating: 4.7, location: "Bhimavaram" },
];

const ServiceSearch = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("");
  const [filterLocation, setFilterLocation] = useState("");
  const navigate = useNavigate();

  const filteredServices = services.filter((service) => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType ? service.type === filterType : true;
    const matchesLocation = filterLocation ? service.location === filterLocation : true;
    return matchesSearch && matchesType && matchesLocation;
  });

  const handleViewProviders = (serviceName) => {
    navigate(`/selectworker?service=${encodeURIComponent(serviceName)}`);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-green-600">Find Local Services</h1>

      {/* Search + Filters */}
      <div className="flex flex-wrap gap-4 mb-6">
        <input
          type="text"
          placeholder="Search service..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border px-4 py-2 rounded w-full sm:w-1/3"
        />

        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="border px-4 py-2 rounded"
        >
          <option value="">All Types</option>
          <option value="Home">Home</option>
          <option value="Fitness">Fitness</option>
          <option value="Education">Education</option>
        </select>

        <select
          value={filterLocation}
          onChange={(e) => setFilterLocation(e.target.value)}
          className="border px-4 py-2 rounded"
        >
          <option value="">All Locations</option>
          <option value="Bhimavaram">Bhimavaram</option>
          <option value="Eluru">Eluru</option>
          <option value="Vijayawada">Vijayawada</option>
        </select>
      </div>

      {/* Results */}
      {filteredServices.length > 0 ? (
        <ul className="space-y-4">
          {filteredServices.map((service) => (
            <li
              key={service.id}
              className="p-4 bg-white rounded shadow hover:shadow-md transition"
            >
              <h2 className="text-xl font-semibold">{service.name}</h2>
              <p className="text-gray-600">Type: {service.type}</p>
              <p className="text-gray-600">Rating: ⭐ {service.rating}</p>
              <p className="text-gray-600">Location: {service.location}</p>
              <button
                onClick={() => handleViewProviders(service.name)}
                className="mt-3 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                View Providers
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No services found.</p>
      )}
    </div>
  );
};

export default ServiceSearch;
