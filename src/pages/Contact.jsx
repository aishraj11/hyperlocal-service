import React from 'react';

const Contact = () => {
  return (
    <div className="bg-gray-100 min-h-screen py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded shadow">
        <h1 className="text-3xl font-bold mb-6 text-blue-700 text-center">Contact Us</h1>
        <p className="mb-4 text-gray-700 text-center">
          Have questions, suggestions, or need help? We'd love to hear from you!
        </p>

        <div className="space-y-4">
          <div>
            <h2 className="text-xl font-semibold mb-1">Email</h2>
            <p className="text-gray-600">support@hyperlocalhub.com</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-1">Phone</h2>
            <p className="text-gray-600">+91 98765 43210</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-1">Address</h2>
            <p className="text-gray-600">2nd Floor, Tech Towers, Madhapur, Hyderabad</p>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-2">Send us a message</h2>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-2 border border-gray-300 rounded"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-2 border border-gray-300 rounded"
            />
            <textarea
              placeholder="Your Message"
              className="w-full px-4 py-2 border border-gray-300 rounded"
              rows="4"
            />
            <button
              type="submit"
              className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
