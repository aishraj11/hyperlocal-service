// import React, { useState } from "react";
// import { toast } from "react-toastify";

// const BookService = () => {
//   const [form, setForm] = useState({ service: "", date: "", time: "" });

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // Show toast notification instead of alert
//     toast.success("Service booked successfully!");
//     console.log(form);

//     // Reset form
//     setForm({ service: "", date: "", time: "" });
//   };

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen flex justify-center">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-6 rounded shadow-md max-w-md w-full"
//       >
//         <h1 className="text-2xl font-bold mb-4 text-blue-700">Book a Service</h1>
//         <input
//           type="text"
//           name="service"
//           placeholder="Service Name"
//           value={form.service}
//           onChange={handleChange}
//           required
//           className="mb-3 w-full border px-3 py-2 rounded"
//         />
//         <input
//           type="date"
//           name="date"
//           value={form.date}
//           onChange={handleChange}
//           required
//           className="mb-3 w-full border px-3 py-2 rounded"
//         />
//         <input
//           type="time"
//           name="time"
//           value={form.time}
//           onChange={handleChange}
//           required
//           className="mb-3 w-full border px-3 py-2 rounded"
//         />
//         <button
//           type="submit"
//           className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800"
//         >
//           Book Now
//         </button>
//       </form>
//     </div>
//   );
// };

// export default BookService;



import React, { useState } from "react";
import { toast } from "react-toastify";

const BookService = () => {
  const [form, setForm] = useState({ service: "", date: "", time: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Show toast notification
    toast.success("Service booked successfully!", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });

    console.log(form);

    // Reset form after booking
    setForm({ service: "", date: "", time: "" });
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen flex justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md max-w-md w-full"
      >
        <h1 className="text-2xl font-bold mb-4 text-blue-700">Book a Service</h1>
        <input
          type="text"
          name="service"
          placeholder="Service Name"
          value={form.service}
          onChange={handleChange}
          required
          className="mb-3 w-full border px-3 py-2 rounded"
        />
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
          className="mb-3 w-full border px-3 py-2 rounded"
        />
        <input
          type="time"
          name="time"
          value={form.time}
          onChange={handleChange}
          required
          className="mb-3 w-full border px-3 py-2 rounded"
        />
        <button
          type="submit"
          className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800"
        >
          Book Now
        </button>
      </form>
    </div>
  );
};

export default BookService;
