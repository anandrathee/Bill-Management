import React from "react";
import { FaLock, FaFileUpload, FaBell } from "react-icons/fa";

const Feature = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#60A5FA] to-[#1E3A8A] flex flex-col items-center justify-center px-6 py-16">
      <h1 className="text-4xl font-extrabold mb-12 text-white drop-shadow-lg">
        App Features
      </h1>

      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-3 gap-10">
        {[
          {
            icon: <FaLock className="mb-4 text-[#22C55E] text-5xl" />,
            title: "Secure Login & Signup",
            desc: "Keep your data safe with encrypted secure authentication.",
          },
          {
            icon: <FaFileUpload className="mb-4 text-[#22C55E] text-5xl" />,
            title: "Upload Product Bills",
            desc: "Easily upload photos or PDFs of your bills for easy access.",
          },
          {
            icon: <FaBell className="mb-4 text-[#22C55E] text-5xl" />,
            title: "Warranty Reminders",
            desc: "Get notified before your product warranties expire.",
          },
        ].map(({ icon, title, desc }, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center text-center hover:shadow-2xl transition-shadow duration-300"
          >
            {icon}
            <h3 className="text-2xl font-semibold mb-2 text-[#1E3A8A]">{title}</h3>
            <p className="text-[#505081]">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Feature;
