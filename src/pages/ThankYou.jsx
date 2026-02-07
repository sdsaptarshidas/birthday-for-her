import { motion } from "framer-motion";

function ThankYou() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.6 }}
      className="relative min-h-screen flex flex-col justify-center items-center bg-pink-200 text-center px-6 overflow-hidden"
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

      {/* Main Content */}
      <div className="relative z-10">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 z-10">
          Thank You For Being Mine 💕
        </h1>

        <p className="text-white text-lg z-10">
          Happy Birthday <span className="text-red-700">My Queen</span> 👑
        </p>

        <p className="text-white text-lg z-10">And with this song… I just wanted to say thank you for being mine. ♡</p>
      </div>

      {/* Bottom Right Signature */}
      <div className="absolute bottom-6 right-6 text-white text-right opacity-90">
        <p className="text-sm md:text-base italic z-10">
          With all my <span className="text-red-700">heart</span>,
        </p>
        <p className="text-sm md:text-base font-semibold mt-1 z-10">
          — Saptarshi
        </p>
      </div>

    </motion.div>
  );
}

export default ThankYou;
