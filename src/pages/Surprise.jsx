import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Surprise() {
  return (
    <motion.div
    initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.6 }}
    className="min-h-screen flex flex-col justify-center items-center bg-rose-100 text-center px-6">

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
      <h2 className="text-4xl font-bold text-rose-600 mb-6 z-10">
        You Are My Forever ❤️
      </h2>

      <p className="max-w-lg text-gray-700 mb-8 z-10">
        I promise to stand by you, annoy you, support you, love you,
        and choose you every single day and lets grow old together baby.
      </p>

      <Link to="/thank-you">
        <button className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-3 rounded-full shadow-lg z-10">
          One Last Thing 💌
        </button>
      </Link>
    </motion.div>
  );
}

export default Surprise;
