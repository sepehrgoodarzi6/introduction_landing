import React from "react";

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-blue-500  to-black w-full flex items-center justify-between px-10 py-6 bg-transparent">
      
      <nav className="bg-white/90 backdrop-blur-md px-18 py-4 rounded-full shadow-md flex items-center justify-center gap-16 text-gray-800 font-medium ">
        <a href="#contact" className="hover:text-blue-600 transition">
          پل ارتباطی
        </a>
        <a href="#home" className="hover:text-blue-600 transition">
          صفحه اصلی
        </a>
        <a href="#about" className="hover:text-blue-600 transition">
          درباره ما
        </a>
      </nav>

      <img
          src="src/pics/logo.png"
          alt="CodeArea Logo"
          className="w-20 h-20 object-contain"
        />
    </header>
  );
};

export default Header;
