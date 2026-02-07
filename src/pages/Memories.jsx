import img1 from "../images/img1.jpeg";
import img2 from "../images/img2.jpeg";
import img3 from "../images/img3.jpeg";
import img4 from "../images/img4.jpeg";
import img5 from "../images/img5.jpeg";
import img6 from "../images/img6.jpeg";
import img7 from "../images/img7.jpeg";
import img8 from "../images/img8.jpeg";
import img9 from "../images/img9.jpeg";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";


function Memories() {
  const images = [img5, img1, img7, img3, img8, img6];

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.6 }}
      className="relative min-h-screen bg-gradient-to-br from-pink-100 to-rose-200 p-6 overflow-hidden"
    >

      {/* Floating Hearts */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute text-pink-300 text-2xl animate-bounce"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDuration: `${2 + Math.random() * 3}s`
          }}
        >
          ❤️
        </div>
      ))}

      <h2 className="text-3xl md:text-4xl font-bold text-center text-rose-600 mb-10 relative z-10">
        My lovely lady 📸
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto relative z-10">
        {images.map((image, index) => (
          <div
            key={index}
            className="relative overflow-hidden rounded-2xl shadow-xl group"
          >
            <img
              src={image}
              alt="memory"
              className="w-full h-72 object-cover transform group-hover:scale-110 transition duration-500"
            />

            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition duration-500 flex items-center justify-center">
              <p className="text-white opacity-0 group-hover:opacity-100 transition">
                My Favorite Person ❤️
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* 🔥 Next Page Button */}
      <div className="flex justify-center mt-12 relative z-10">
        <Link to="/surprise">
          <button className="bg-rose-600 hover:bg-rose-700 text-white px-8 py-3 rounded-full shadow-lg transition transform hover:scale-105">
            One More Thing 💌
          </button>
        </Link>
      </div>

    </motion.div>
  );
}


export default Memories;
