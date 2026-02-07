import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const reasons = [
  "You are still a kid , which i really like.",
  "You are not like other girls , feels like i can marry you.",
  "You are quite understanding and kind and family oriented.",
  "I think you believe in me.",
  "You are slowly becoming my favorite person."
];

function WhyLove() {
  const [index, setIndex] = useState(0);

  const nextReason = () => {
    if (index < reasons.length - 1) {
      setIndex(index + 1);
    }
  };

  return (
    <motion.div
    initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.6 }}
    className="min-h-screen flex flex-col justify-center items-center bg-rose-50 text-center px-6">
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
      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full z-10">
        
        <p className="text-xl mb-6 transition-all duration-500">
          {reasons[index]}
        </p>
        {/* <motion.p
  key={index}
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.6 }}
>
  {reasons[index]}
</motion.p> */}

        {/* Show Next button while reasons remain */}
        {index < reasons.length - 1 ? (
          <button
            onClick={nextReason}
            className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-2 rounded-full transition"
          >
            Next 💕
          </button>
        ) : (
          /* After last reason show navigation button */
          <Link to="/memories">
            <button className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-2 rounded-full transition">
              Its All about you 📸
            </button>
          </Link>
        )}

      </div>
    </motion.div>
  );
}

export default WhyLove;
