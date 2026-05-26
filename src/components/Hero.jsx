import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import { motion } from "framer-motion";
import profile from "../assets/Sam_Photo.jpeg";

const Hero = () => {
  return (
    <section className="min-h-screen bg-black text-white flex items-center justify-center px-6 pt-20">
      
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-purple-400 text-lg mb-3 font-medium">
            Hello, Welcome 👋
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-5">
            I'm
            <span className="text-purple-500"> Samiksha</span>
          </h1>

          <h2 className="text-2xl md:text-3xl text-gray-300 font-semibold mb-6">
            Full Stack Developer
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-xl">
            Passionate Full Stack Developer skilled in React,
            Java, Spring Boot, SQL, and modern web technologies.
            I love building responsive and user-friendly web applications.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-4">
            
            <button className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-xl text-lg font-medium transition duration-300 shadow-lg hover:scale-105">
              View Projects
            </button>

            <button className="border border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white px-6 py-3 rounded-xl text-lg font-medium transition duration-300 flex items-center gap-2">
              <FaDownload />
              Resume
            </button>
          </div>

          {/* SOCIAL ICONS */}
          <div className="flex gap-5 mt-8 text-3xl">
            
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
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          
          <div className="relative">
            
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-purple-600 blur-3xl opacity-30 rounded-full"></div>

            {/* Profile Image */}
            <img
              src={profile}
              alt="profile"
              className="relative w-[300px] md:w-[400px] rounded-3xl border-4 border-purple-500 shadow-2xl object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;