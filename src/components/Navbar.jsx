import { useState } from "react";
import {
  FaBars,
  FaTimes,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Contact",
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-lg border-b border-purple-500/20 shadow-lg">
      
      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        {/* Navbar Content */}
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-xl font-bold">
              S
            </div>

            <h1 className="text-2xl font-bold text-white">
              Samiksha
              <span className="text-purple-500">.</span>
            </h1>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8 text-white font-medium">
            {navItems.map((item, index) => (
              <li
                key={index}
                className="relative cursor-pointer group transition duration-300"
              >
                <span className="hover:text-purple-400 transition duration-300">
                  {item}
                </span>

                {/* Hover Underline */}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-purple-500 transition-all duration-300 group-hover:w-full"></span>
              </li>
            ))}
          </ul>

          {/* Social Icons */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="text-white text-xl hover:text-purple-400 transition duration-300 hover:scale-110"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="text-white text-xl hover:text-purple-400 transition duration-300 hover:scale-110"
            >
              <FaLinkedin />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div
            className="md:hidden text-white text-2xl cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          isOpen ? "max-h-[400px]" : "max-h-0"
        }`}
      >
        <div className="bg-black/95 backdrop-blur-xl px-6 py-5 border-t border-purple-500/20">
          
          {/* Mobile Links */}
          <ul className="flex flex-col gap-6 text-white text-lg font-medium">
            {navItems.map((item, index) => (
              <li
                key={index}
                className="hover:text-purple-400 transition duration-300 cursor-pointer"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </li>
            ))}
          </ul>

          {/* Mobile Social Icons */}
          <div className="flex gap-5 mt-8 text-2xl">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="text-white hover:text-purple-400 transition duration-300"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="text-white hover:text-purple-400 transition duration-300"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;