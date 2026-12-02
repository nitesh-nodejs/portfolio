// src/components/AnimatedButton.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import "../Buttons/ButtonStyle.css"

const AnimatedButton = ({ label = "button", setDisplayStyle }) => {
  const [isActive, setIsActive] = useState({});
  return (
    <button className="animated-button"
    onClick={() => setDisplayStyle((prev) => ({...prev, display: prev.display == "none" ? "block" : "none" }))}
    >
    {label}
     </button>
  );
};

export default AnimatedButton;
