import "../styles/Home.css";
import { useState, useEffect } from "react";

const banners = [
  "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",
  "https://images.unsplash.com/photo-1512436991641-6745cdb1723f",
  "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c",
];

function Home() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % banners.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="home">

      {/* HERO SLIDER */}
      <div className="hero">
        <img src={banners[index]} alt="banner" />
        <div className="hero-text">
          <h1>Women’s Fashion Sale</h1>
          <p>Up to 60% OFF on trending styles</p>
        
        </div>
      </div>

      {/* OFFER STRIP */}
      <div className="offer-strip">
        <div> Flat 50% OFF</div>
        <div> Free Delivery</div>
        <div> Extra 10% with Code: PINK10</div>
      </div>

     
      </div>

     

    
  );
}

export default Home;
