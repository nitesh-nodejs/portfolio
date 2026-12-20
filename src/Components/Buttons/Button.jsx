// src/components/AnimatedButton.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import "../Buttons/ButtonStyle.css"

const AnimatedButton = ({ label = "button", setDisplayStyle }) => {
  return (
    <button className="animated-button"
    onClick={() => setDisplayStyle((prev) => ({...prev, display: prev.display == "none" ? "block" : "none" }))}
    >
    <span style={{color: label.startsWith("M") ? "black" : ""}}>{label}</span>
     </button>
  );
};

export default AnimatedButton;
