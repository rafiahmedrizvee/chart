import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Company Info */}
        <div>
          <h3 className="text-xl font-bold text-white mb-4">AnalyticsPro</h3>
          <p className="text-gray-400">
            Professional dashboards and charts to help your business grow with data-driven decisions.
          </p>
        </div>

        {/* Navigation Links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Links</h4>
          <ul>
            <li className="mb-2 hover:text-blue-500 cursor-pointer">Home</li>
            <li className="mb-2 hover:text-blue-500 cursor-pointer">About</li>
            <li className="mb-2 hover:text-blue-500 cursor-pointer">Dashboard</li>
            <li className="mb-2 hover:text-blue-500 cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
          <p>Email: support@analyticspro.com</p>
          <p>Phone: +880 1234 567890</p>
          <p>Address: Dhaka, Bangladesh</p>
        </div>
      </div>

      <div className="text-center mt-10 text-gray-500">
        © 2026 AnalyticsPro. All rights reserved.
      </div>
    </footer>
  );
}
