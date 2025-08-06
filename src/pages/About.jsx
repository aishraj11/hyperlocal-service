import React from 'react';

const About = () => {
  return (
    <div className="bg-gray-100 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded shadow">
        <h1 className="text-3xl font-bold mb-6 text-blue-700 text-center">About HyperLocal Hub</h1>
        <p className="text-gray-700 mb-4">
          HyperLocal Hub is a next-generation platform connecting service providers and customers in your area.
          Whether you need a plumber, electrician, tutor, or cleaner — find trusted professionals near you instantly.
        </p>
        <p className="text-gray-700 mb-4">
          We aim to make booking local services as easy as shopping online. With verified profiles, real reviews, and instant booking,
          HyperLocal Hub empowers users to make better choices for their daily needs.
        </p>
        <p className="text-gray-700">
          Built with passion by a team dedicated to solving real-world problems in the hyperlocal service market.
        </p>
      </div>
    </div>
  );
};

export default About;
