import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Home({ startMusic }) {
//     const handleEnter = () => {
//     startMusic();
//   };
  return (

   
    <motion.div
    initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.6 }}
    className="min-h-screen flex flex-col justify-center items-center bg-pink-100 text-center px-4">
        {[...Array(20)].map((_, i) => (
    <div
      key={i}
      className="absolute text-pink-300 text-2xl animate-bounce "
      style={{
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        animationDuration: `${2 + Math.random() * 3}s`
      }}
    >
      ❤️
    </div>
  ))}
     <h1 className="text-4xl md:text-6xl font-bold text-pink-600 mb-6 z-10">
        Happy Birthday My Love Madhurima 💖
      </h1>

      <p className="text-lg md:text-xl text-gray-700 mb-8 z-10">
        Today 8th Feb is all about you ✨
      </p>

      <Link to="/why-i-love-you">
    
        <button 
        // onClick={handleEnter}
        onClick={startMusic}
        className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-full shadow-lg transition z-10">
          Enter my heart 💕
        </button>
      </Link>

      
    </motion.div>

    
  );
}

export default Home;


