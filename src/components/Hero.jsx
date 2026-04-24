import React,{useState,useEffect} from 'react';
import "./Hero.css";

import image1 from "../assets/image1.png";
import image2 from "../assets/image2.png";
import image3 from "../assets/image3.png";
import{useNavigate} from "react-router-dom";

const images=[image1,image2,image3];

function Hero () {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000); // change every 3 seconds

    return () => clearInterval(interval);
  }, []);
 
  return (
    <div className="hero"
      style={{ backgroundImage: `url(${images[currentImage]})` }}>
        <div className="container-text">
      <h1>Discover Delicious Recipes Every Day</h1>
    <p>Simple Ingredients.Amazing flavors.Cook with confidence and joy.</p>
    
    <div className='hero-button'>
      const navigate=useNavigate();
      <button className="explore-btn" onClick={() => navigate("/blogs")}>
        Explore Blog 
        </button>
        <button className='write-btn' onClick={() => navigate("/writes")}> Write a Blog
        </button>
    </div>
   </div>
   </div>
)
}
export default Hero
