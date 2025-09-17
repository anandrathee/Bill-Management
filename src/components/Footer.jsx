import React from "react";

const Footer = () => {
  return (
    <footer className="w-full border-t border-[#3B82F6] py-6 bg-[#1E3A8A] text-center text-[#60A5FA] text-sm select-none">
      <p>
        © 2025 <span className="font-semibold text-white">BillManager</span>. All rights reserved.
      </p>
      <p className="mt-1">
        Contact:{" "}
        <a
          href="mailto:support@billmanager.com"
          className="text-[#22C55E] hover:underline"
        >
          support@billmanager.com
        </a>
      </p>
    </footer>
  );
};

export default Footer;
