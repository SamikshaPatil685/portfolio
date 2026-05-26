import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#0a0a0a] text-white border-t border-purple-500/20">
      
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
        
        <div className="grid md:grid-cols-3 gap-10">
          
          {/* LEFT */}
          <div>
            <h1 className="text-3xl font-bold mb-4">
              Samiksha
              <span className="text-purple-500">.</span>
            </h1>

            <p className="text-gray-400 leading-relaxed">
              Passionate Full Stack Developer focused on building
              responsive, scalable, and user-friendly web applications.
            </p>
          </div>

          {/* CENTER */}
          <div>
            <h2 className="text-xl font-semibold mb-5 text-purple-400">
              Quick Links
            </h2>

            <ul className="space-y-3 text-gray-300">
              <li className="hover:text-purple-400 transition duration-300 cursor-pointer">
                Home
              </li>

              <li className="hover:text-purple-400 transition duration-300 cursor-pointer">
                About
              </li>

              <li className="hover:text-purple-400 transition duration-300 cursor-pointer">
                Skills
              </li>

              <li className="hover:text-purple-400 transition duration-300 cursor-pointer">
                Projects
              </li>

              <li className="hover:text-purple-400 transition duration-300 cursor-pointer">
                Contact
              </li>
            </ul>
          </div>

          {/* RIGHT */}
          <div>
            <h2 className="text-xl font-semibold mb-5 text-purple-400">
              Connect With Me
            </h2>

            <div className="flex gap-5 text-2xl">
              
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-purple-400 transition duration-300 hover:scale-110"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-purple-400 transition duration-300 hover:scale-110"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-purple-400 transition duration-300 hover:scale-110"
              >
                <FaInstagram />
              </a>
            </div>

            <p className="text-gray-400 mt-5">
              samiksha@example.com
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-purple-500/10 py-5 px-6">
        
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          <p className="text-gray-400 text-sm text-center">
            © 2026 Samiksha Patil. All Rights Reserved.
          </p>

          {/* Scroll Top Button */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="bg-purple-600 hover:bg-purple-700 p-3 rounded-full transition duration-300 hover:scale-110 shadow-lg"
          >
            <FaArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;