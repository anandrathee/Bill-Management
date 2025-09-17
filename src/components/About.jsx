import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#60A5FA] text-[#1E3A8A]">
      {/* Header */}
      <header className="bg-[#1E3A8A] text-white py-6 shadow-md">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold">About BillManager</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-6 py-16 max-w-4xl">
        <section className="mb-12 text-center">
          <h2 className="text-3xl font-semibold mb-4">Our Mission</h2>
          <p className="text-lg leading-relaxed max-w-3xl mx-auto">
            BillManager is dedicated to helping you securely store and manage all your product bills in one place. We want to take the stress out of handling warranties and ensure you never lose important documents again.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-semibold mb-6 text-center">Why Choose BillManager?</h2>
          <ul className="space-y-6 max-w-3xl mx-auto text-left text-[#1E3A8A]">
            {[
              { title: "Secure & Private", desc: "Your bills and information are safely stored with us." },
              { title: "Easy Upload & Access", desc: "Quickly upload bills with just a few clicks and access them anytime." },
              { title: "Warranty Reminders", desc: "Never miss your product warranty expiry with smart notifications." },
              { title: "User-Friendly Interface", desc: "Clean and simple design for hassle-free bill management." }
            ].map(({ title, desc }, idx) => (
              <li key={idx} className="flex items-start space-x-4">
                <div className="text-[#3B82F6] mt-1">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p>
                  <strong>{title}:</strong> {desc}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-semibold mb-6">Get Started Today</h2>
          <p className="text-lg leading-relaxed mb-8">
            Join thousands of users who have simplified their bill management with BillManager. Sign up now to keep your product bills safe and accessible.
          </p>
          <Link to="/signup" className="px-10 py-3 bg-[#1E3A8A] text-white rounded-lg hover:bg-[#3B82F6] transition">
            Sign Up
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#3B82F6] text-center text-white py-6 mt-auto">
        © 2025 BillManager. All rights reserved.
      </footer>
    </div>
  );
};

export default About;
