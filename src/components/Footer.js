import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 text-center">
      <p className="text-sm">&copy; {new Date().getFullYear()} CodingNinjas Clone. All rights reserved.</p>
      <div className="flex justify-center gap-6 mt-3">
        <a href="#" className="hover:text-orange-400">Facebook</a>
        <a href="#" className="hover:text-orange-400">Instagram</a>
        <a href="#" className="hover:text-orange-400">Twitter</a>
      </div>
    </footer>
  );
}

export default Footer;
