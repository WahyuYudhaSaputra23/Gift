import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import AudioPlayer from "./components/AudioPlayer.jsx";

import Landing  from "./pages/Landing.jsx";
import Birthday from "./pages/Birthday.jsx";
import Gallery  from "./pages/Gallery.jsx";
import Letter   from "./pages/Letter.jsx";
import Game     from "./pages/Game.jsx";
import Thanks   from "./pages/Thanks.jsx";

export default function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing/>} />
        <Route path="/birthday" element={<Birthday/>} />
        <Route path="/gallery" element={<Gallery/>} />
        <Route path="/letter" element={<Letter/>} />
        <Route path="/game" element={<Game/>} />
        <Route path="/thanks" element={<Thanks/>} />
      </Routes>
      <AudioPlayer />
    </BrowserRouter>
  );
}
