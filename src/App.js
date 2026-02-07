
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import WhyLove from "./pages/WhyLove";
import Memories from "./pages/Memories";
import Surprise from "./pages/Surprise";
import ThankYou from "./pages/ThankYou";
import Navbar from "./components/NavBar";
import MusicPlayer from "./components/MusicPlayer";
import { useState } from "react";

import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
// import { AnimatePresence } from "framer-motion";



// function AnimatedRoutes() {
//   // const location = useLocation();

//   return (
//     <AnimatePresence mode="wait">
//       <Routes location={location} key={location.pathname}>
//         <Route path="/" element={<Home />} />
//         <Route path="/why-i-love-you" element={<WhyLove />} />
//         <Route path="/memories" element={<Memories />} />
//         <Route path="/surprise" element={<Surprise />} />
//         <Route path="/thank-you" element={<ThankYou />} />
//       </Routes>
//     </AnimatePresence>
//   );
// }

// function App() {
//   return (
//     <Router>
//       <Navbar />
//        <MusicPlayer />
//       <div className="pt-20">
//         <AnimatedRoutes />
//       </div>
//     </Router>
//   );
// }
// function App() {
//   const [musicStarted, setMusicStarted] = useState(false);

//   return (
//     <Router>
//       <Navbar />
//       <MusicPlayer shouldPlay={musicStarted} />

//       <div className="pt-20">
//         <Routes>
//           <Route path="/" element={<Home startMusic={() => setMusicStarted(true)} />} />
//           <Route path="/why-i-love-you" element={<WhyLove />} />
//           <Route path="/memories" element={<Memories />} />
//           <Route path="/surprise" element={<Surprise />} />
//           <Route path="/thank-you" element={<ThankYou />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }


function App() {
  const [musicStarted, setMusicStarted] = useState(false);

  return (
    <Router>
      <MainApp musicStarted={musicStarted} setMusicStarted={setMusicStarted} />
    </Router>
  );
}

function MainApp({ musicStarted, setMusicStarted }) {
  const location = useLocation();

  const isThankYouPage = location.pathname === "/thank-you";

  return (
    <>
      <Navbar />
      <MusicPlayer 
        shouldPlay={musicStarted} 
        shouldFadeOut={isThankYouPage}
      />

      <div className="pt-20">
        <Routes>
          <Route 
            path="/" 
            element={<Home startMusic={() => setMusicStarted(true)} />} 
          />
          <Route path="/why-i-love-you" element={<WhyLove />} />
          <Route path="/memories" element={<Memories />} />
          <Route path="/surprise" element={<Surprise />} />
          <Route path="/thank-you" element={<ThankYou />} />
        </Routes>
      </div>
    </>
  );
}


export default App;
