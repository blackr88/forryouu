import React, { useEffect, useRef, useState } from "react";
import "./App.css";
import gemoy from "../src/imgs/a9QBC2aru310k.webp";
import love from "../src/imgs/26FLdmIp6wJr91JAI.webp";
import song from "../src/imgs/song.mp3";
import effect from "../src/imgs/effect.mp3";

function App() {
  const mainContainerRef = useRef(null);
  const bgmRef = useRef(null);
  const sfxRef = useRef(null);

  const [firstClick, setFirstClick] = useState(true);
  const [showLove, setShowLove] = useState(false);
  const [audioUnlocked, setAudioUnlocked] = useState(false);

  // --- Unlock Audio ---
  useEffect(() => {
    const unlockAudio = () => {
      if (!audioUnlocked) {
        try {
          bgmRef.current.play().then(() => bgmRef.current.pause());
          sfxRef.current.play().then(() => sfxRef.current.pause());
        } catch (e) {
          console.warn("Autoplay blocked:", e);
        }
        setAudioUnlocked(true);
      }
    };

    document.addEventListener("click", unlockAudio, { once: true });
    return () => document.removeEventListener("click", unlockAudio);
  }, [audioUnlocked]);

  // --- Fungsi tombol Gamau ---
  const handleGamau = (e) => {
    const button = e.currentTarget;
    const sfx = sfxRef.current;
    const container = mainContainerRef.current;

    if (!container) return;

    try {
      sfx.currentTime = 0;
      sfx.play().catch(() => {});
    } catch (error) {
      console.warn("Audio play blocked:", error);
    }

    const containerWidth = container.offsetWidth;
    const containerHeight = container.offsetHeight;
    const buttonWidth = button.offsetWidth;
    const buttonHeight = button.offsetHeight;

    const maxLeft = containerWidth - buttonWidth;
    const maxTop = containerHeight - buttonHeight;

    const randomLeft = Math.floor(Math.random() * maxLeft);
    const randomTop = Math.floor(Math.random() * maxTop);

    button.style.position = "absolute";
    button.style.left = `${randomLeft}px`;
    button.style.top = `${randomTop}px`;

    if (firstClick) {
      button.classList.add("wiggle");
      setTimeout(() => button.classList.remove("wiggle"), 400);
      setFirstClick(false);
    }
  };

  // --- Fungsi tombol Mau ---
  const handleMau = () => {
    setShowLove(true);
    const bgm = bgmRef.current;
    try {
      bgm.play().catch(() => {});
    } catch (error) {
      console.warn("BGM play blocked:", error);
    }
  };

  return (
    <div>
      <div
        ref={mainContainerRef}
        id="main-container"
        className="relative w-full max-w-md mx-auto bg-white bg-opacity-80 backdrop-blur-md rounded-3xl shadow-2xl p-8 text-center"
      >
        {!showLove ? (
          <div id="ask-container">
            <h1 className="text-4xl md:text-5xl font-pacifico text-rose-500 mb-4">
              Hai Cantik!
            </h1>
            <img
              src={gemoy}
              alt="gemoy"
              className="mx-auto rounded-xl shadow-lg my-6 w-48"
            />
            <h2 className="text-2xl md:text-3xl font-bold text-gray-700 mb-8">
              Mau ngga jadi pacar aku?
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                id="btn_mau"
                onClick={handleMau}
                className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transform hover:scale-105 transition-transform duration-300"
              >
                Mau
              </button>
              <button
                id="btn_gamau"
                onClick={handleGamau}
                className="w-full sm:w-auto bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transform hover:scale-105 transition-transform duration-300"
              >
                Gamau
              </button>
            </div>
          </div>
        ) : (
          <div id="love-container" className="text-center">
            <h1 className="text-4xl md:text-5xl font-pacifico text-rose-500 mb-4">
              Yeay! I Love You! ❤️
            </h1>
            <p className="text-gray-600 text-lg">
              Sekarang kamu pacar aku ya!!
            </p>
            <img
              src={love}
              alt="love"
              className="mx-auto rounded-xl shadow-lg my-6"
            />
          </div>
        )}
      </div>

      {/* --- Audio Elements --- */}
      <audio ref={bgmRef} id="background-music" loop>
        <source src={song} type="audio/mpeg" />
        Browser Anda tidak mendukung elemen audio.
      </audio>

      <audio ref={sfxRef} id="sfx-gamau">
        <source src={effect} type="audio/mpeg" />
        Browser Anda tidak mendukung elemen audio.
      </audio>
    </div>
  );
}

export default App;