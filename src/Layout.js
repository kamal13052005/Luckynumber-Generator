import { useState } from "react";
import "./style.css";
import slides from "./slides";

function Layout() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [luckyNumber, setLuckyNumber] = useState(null);
  const [isGenerated, setIsGenerated] = useState(false);

  function generateNumber() {
    const random = Math.floor(Math.random() * 100) + 1;
    setLuckyNumber(random);
    setIsGenerated(true);
  }

  function nextSlide() {
    if (currentIndex < slides.length - 1) {
      setCurrentIndex(currentIndex + 1);
      resetLuckyState();
    }
  }

  function prevSlide() {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      resetLuckyState();
    }
  }

  function resetLuckyState() {
    setIsGenerated(false);
    setLuckyNumber(null);
  }

  return (
    <div className="main-wrapper">
      <div className="glass-card">
        {/* Left Content */}
        <div className="left-section">
          <img
            src={slides[currentIndex].image}
            alt={`Slide ${slides[currentIndex].id}`}
            className="slide-img"
          />

          {isGenerated && (
            <div className="animated-overlay">🎉 {luckyNumber}</div>
          )}
        </div>

        {/* Right Content*/}
        <div className="right-section">
          <h1 style={{ marginBottom: "20px" }}>
            LuckyCharm {currentIndex + 1}
          </h1>

          <p style={{ marginBottom: "20px", opacity: 0.8 }}>
            Click generate to see your luck for this image!
          </p>

          {!isGenerated ? (
            <button className="gen-btn" onClick={generateNumber}>
              ✨ Generate
            </button>
          ) : (
            <div className="status-msg">
              <p>Lucky number generated!</p>
              <small>Click Next to continue.</small>
            </div>
          )}

          <div className="nav-group">
            <button
              className="nav-btn"
              onClick={prevSlide}
              disabled={currentIndex === 0}
              style={{ opacity: currentIndex === 0 ? 0.5 : 1 }}
            >
              ◀ Prev
            </button>

            <button
              className="nav-btn"
              onClick={nextSlide}
              disabled={currentIndex === slides.length - 1}
              style={{ opacity: currentIndex === slides.length - 1 ? 0.5 : 1 }}
            >
              Next ▶
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Layout;
