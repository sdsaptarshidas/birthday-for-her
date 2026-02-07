// // import { useRef, useState, useEffect } from "react";

// // function MusicPlayer() {
// //   const audioRef = useRef(null);
// //   const [isPlaying, setIsPlaying] = useState(false);

// //   useEffect(() => {
// //     // Try autoplay (browsers may block until interaction)
// //     audioRef.current.volume = 0.3; // Soft volume
// //   }, []);

// //   const toggleMusic = () => {
// //     if (isPlaying) {
// //       audioRef.current.pause();
// //     } else {
// //       audioRef.current.play();
// //     }
// //     setIsPlaying(!isPlaying);
// //   };

// //   return (
// //     <>
// //       <audio ref={audioRef} loop>
// //         <source src="/music.mp3" type="audio/mpeg" />
// //       </audio>

// //       {/* Floating Music Button */}
// //       <button
// //         onClick={toggleMusic}
// //         className="fixed bottom-5 right-5 bg-white/70 backdrop-blur-md shadow-lg rounded-full p-3 text-xl hover:scale-110 transition"
// //       >
// //         {isPlaying ? "🔊" : "🎵"}
// //       </button>
// //     </>
// //   );
// // }

// // export default MusicPlayer;


// import { useRef, useEffect } from "react";

// function MusicPlayer({ shouldPlay }) {
//   const audioRef = useRef(null);

//   useEffect(() => {
//     if (shouldPlay) {
//       audioRef.current.volume = 0.25; // soft romantic volume
//       audioRef.current.play().catch(() => {});
//     }
//   }, [shouldPlay]);

//   return (
//     <audio ref={audioRef} loop>
//       <source src="/music.mp3" type="audio/mpeg" />
//     </audio>
//   );
// }

// export default MusicPlayer;

import { useRef, useEffect, useState } from "react";

function MusicPlayer({ shouldPlay, shouldFadeOut }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Start music when allowed
  useEffect(() => {
    if (shouldPlay && audioRef.current) {
      audioRef.current.volume = 0;
      audioRef.current.play().then(() => {
        setIsPlaying(true);

        // Fade in
        let vol = 0;
        const fadeIn = setInterval(() => {
          if (vol < 0.25) {
            vol += 0.02;
            audioRef.current.volume = vol;
          } else {
            clearInterval(fadeIn);
          }
        }, 200);
      }).catch(() => {});
    }
  }, [shouldPlay]);

  // Fade out on Thank You page
//   useEffect(() => {
//     if (shouldFadeOut && audioRef.current) {
//       let vol = audioRef.current.volume;
//       const fadeOut = setInterval(() => {
//         if (vol > 0.02) {
//           vol -= 0.02;
//           audioRef.current.volume = vol;
//         } else {
//           clearInterval(fadeOut);
//           audioRef.current.pause();
//           setIsPlaying(false);
//         }
//       }, 200);
//     }
//   }, [shouldFadeOut]);

// Fade out 30 seconds after Thank You page
useEffect(() => {
  if (shouldFadeOut && audioRef.current) {

    const timeout = setTimeout(() => {
      let vol = audioRef.current.volume;

      const fadeOut = setInterval(() => {
        if (vol > 0.02) {
          vol -= 0.02;
          audioRef.current.volume = vol;
        } else {
          clearInterval(fadeOut);
          audioRef.current.pause();
          setIsPlaying(false);
        }
      }, 200);

    }, 30000); // 30 seconds delay

    return () => clearTimeout(timeout);
  }
}, [shouldFadeOut]);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <>
      <audio ref={audioRef} loop>
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>

      {/* Floating Music Button */}
      {shouldPlay && (
        <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start gap-2">
          
          {/* Now Playing Indicator */}
          {isPlaying && (
            <div className="bg-white/70 backdrop-blur-md text-sm px-4 py-2 rounded-full shadow-md text-rose-500">
              Now Playing ♡
            </div>
          )}

          <button
            onClick={toggleMusic}
            className="bg-white/80 backdrop-blur-md shadow-lg rounded-full p-4 text-xl hover:scale-110 transition"
          >
            {isPlaying ? "🔊" : "🎵"}
          </button>

        </div>
      )}
    </>
  );
}

export default MusicPlayer;

