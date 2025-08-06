import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-blue-700 text-white text-center py-4 mt-8">
      <p>© 2025 HyperLocal Hub. All rights reserved.</p>
      <div className="mt-2 space-x-4">
        <Link to="/about" className="hover:underline">About</Link>
        <Link to="/contact" className="hover:underline">Contact Us</Link>
      </div>
    </footer>
  );
};

export default Footer;
