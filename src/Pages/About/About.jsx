import React from "react";

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-20 px-6 text-center">
        <h1 className="text-4xl lg:text-5xl font-bold mb-4">About Our Analytics Platform</h1>
        <p className="text-lg lg:text-xl max-w-2xl mx-auto">
          We provide professional analytics solutions with modern, interactive dashboards, powerful charts, and real-time insights. 
          Our goal is to empower businesses to make data-driven decisions efficiently.
        </p>
      </section>

      {/* About Content Section */}
      <section className="py-20 px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4 text-gray-800">Who We Are</h2>
          <p className="text-gray-700 mb-4">
            We are a team of dedicated professionals focused on building intuitive and interactive analytics dashboards for businesses of all sizes. 
            Our tools are designed to help you visualize, understand, and act on your data seamlessly.
          </p>
          <p className="text-gray-700">
            From simple metrics to complex KPIs, we provide solutions that turn data into actionable insights, helping your business grow smarter.
          </p>
        </div>
        <div>
          <img
            src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80"
            alt="Analytics Team"
            className="rounded-lg shadow-lg"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16 px-6 lg:px-20">
        <h2 className="text-3xl font-bold mb-10 text-center text-gray-800">Our Impact</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div className="bg-blue-50 rounded-lg p-8 shadow hover:shadow-lg transition">
            <h3 className="text-4xl font-bold text-blue-600 mb-2">10K+</h3>
            <p className="text-gray-700">Active Users</p>
          </div>
          <div className="bg-green-50 rounded-lg p-8 shadow hover:shadow-lg transition">
            <h3 className="text-4xl font-bold text-green-600 mb-2">500+</h3>
            <p className="text-gray-700">Businesses Served</p>
          </div>
          <div className="bg-yellow-50 rounded-lg p-8 shadow hover:shadow-lg transition">
            <h3 className="text-4xl font-bold text-yellow-600 mb-2">99%</h3>
            <p className="text-gray-700">Satisfaction Rate</p>
          </div>
        </div>
      </section>
    </div>
  );
}
