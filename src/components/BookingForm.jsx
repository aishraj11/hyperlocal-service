import React, { useState } from 'react';

const BookingForm = ({ onSubmit }) => {
  const [form, setForm] = useState({
    name: '',
    contact: '',
    date: '',
    time: '',
    address: '',
    notes: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({ name: '', contact: '', date: '', time: '', address: '', notes: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded shadow max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-blue-700 mb-4">Book This Service</h2>

      <input
        type="text"
        name="name"
        placeholder="Your Name"
        value={form.name}
        onChange={handleChange}
        required
        className="w-full px-4 py-2 border border-gray-300 rounded"
      />

      <input
        type="text"
        name="contact"
        placeholder="Contact Number"
        value={form.contact}
        onChange={handleChange}
        required
        className="w-full px-4 py-2 border border-gray-300 rounded"
      />

      <div className="flex flex-col sm:flex-row gap-4">
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
          className="flex-1 px-4 py-2 border border-gray-300 rounded"
        />
        <input
          type="time"
          name="time"
          value={form.time}
          onChange={handleChange}
          required
          className="flex-1 px-4 py-2 border border-gray-300 rounded"
        />
      </div>

      <input
        type="text"
        name="address"
        placeholder="Service Address"
        value={form.address}
        onChange={handleChange}
        required
        className="w-full px-4 py-2 border border-gray-300 rounded"
      />

      <textarea
        name="notes"
        placeholder="Additional Notes (optional)"
        value={form.notes}
        onChange={handleChange}
        rows="3"
        className="w-full px-4 py-2 border border-gray-300 rounded"
      />

      <button type="submit" className="w-full bg-blue-700 text-white py-2 rounded hover:bg-blue-800">
        Confirm Booking
      </button>
    </form>
  );
};

export default BookingForm;
